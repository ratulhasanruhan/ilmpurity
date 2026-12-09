<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\GroupSessionStatus;
use Modules\TutorBooking\Events\BookingStatusChanged;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\BookingEvent;

/**
 * Every change to a booking's status goes through here, and nowhere else.
 *
 * Each move is checked against the allowed transitions, runs in a transaction
 * on a freshly locked row (so two requests cannot both win), leaves an audit
 * row, and announces itself with BookingStatusChanged once committed.
 */
class BookingLifecycleService
{
    public function __construct(
        private readonly TutoringSettings $settings,
        private readonly RefundPolicy $refunds,
        private readonly LedgerService $ledger,
    ) {}

    /**
     * The payment arrived. Confirms the booking, or hands it to the tutor to
     * accept. Calling it again with the same transaction does nothing, so a
     * gateway retrying its callback is harmless.
     *
     * @throws BookingException
     */
    public function markPaid(Booking $booking, string $transactionId, int $taxMinor = 0): Booking
    {
        return DB::transaction(function () use ($booking, $transactionId, $taxMinor) {
            $locked = $this->lock($booking);

            if ($locked->payment_transaction_id === $transactionId) {
                return $locked;
            }

            if ($locked->status !== BookingStatus::Held) {
                throw new BookingException('This booking is no longer waiting for payment.');
            }

            // Paid after the hold ran out: keep it only if nobody took the slot meanwhile.
            if ($locked->isHoldExpired() && ! $this->slotIsStillFree($locked)) {
                $this->move($locked, BookingStatus::Cancelled, null, 'system', 'hold_expired_after_payment', [
                    'cancelled_by' => 'system',
                    'cancel_reason' => 'The time was taken before your payment arrived.',
                    'cancelled_at' => now(),
                    'paid_at' => now(),
                    'payment_transaction_id' => $transactionId,
                    'tax_minor' => $taxMinor,
                    'refund_percent' => 100,
                ]);

                $locked->refresh();
                $this->ledger->recordPayment($locked);
                $this->ledger->recordCancellation($locked, 100);

                return $locked;
            }

            return $this->confirmOrRequest($locked, [
                'paid_at' => now(),
                'payment_transaction_id' => $transactionId,
                'tax_minor' => $taxMinor,
            ]);
        });
    }

    /**
     * Pay with the student's credit balance instead of a gateway. The credit
     * has to cover the price and tax in full.
     *
     * @throws BookingException
     */
    public function markPaidWithCredit(Booking $booking, User $student): Booking
    {
        return DB::transaction(function () use ($booking, $student) {
            $locked = $this->lock($booking);

            if (! $locked->isStudent($student) || $locked->status !== BookingStatus::Held || $locked->isHoldExpired()) {
                throw new BookingException('This booking can no longer be paid.');
            }

            $tax = $locked->expectedTaxMinor();

            if ($locked->price_minor <= 0 || $this->ledger->creditMinor($student->id) < $locked->price_minor + $tax) {
                throw new BookingException('Your credit does not cover this booking.');
            }

            return $this->confirmOrRequest($locked, [
                'paid_at' => now(),
                'payment_transaction_id' => 'credit-'.$locked->uuid,
                'tax_minor' => $tax,
            ], fromCredit: true);
        });
    }

    /**
     * A booking that costs nothing (free first session) needs no payment step.
     *
     * @throws BookingException
     */
    public function confirmFree(Booking $booking): Booking
    {
        if ($booking->price_minor > 0) {
            throw new BookingException('This booking has to be paid for.');
        }

        return DB::transaction(function () use ($booking) {
            $locked = $this->lock($booking);

            if ($locked->status !== BookingStatus::Held) {
                return $locked;
            }

            if ($locked->isHoldExpired() && ! $this->slotIsStillFree($locked)) {
                throw new BookingException('That time is no longer available. Please pick another.');
            }

            return $this->confirmOrRequest($locked, ['paid_at' => now()]);
        });
    }

    public function accept(Booking $booking, User $tutor): Booking
    {
        return $this->transition($booking, BookingStatus::Confirmed, $tutor, 'tutor', 'accepted', [
            'confirmed_at' => now(),
            'respond_by' => null,
        ]);
    }

    public function decline(Booking $booking, User $tutor, string $reason): Booking
    {
        return $this->cancelWith($booking, $tutor, 'tutor', $reason);
    }

    /**
     * Cancel on behalf of a student, tutor or admin.
     *
     * @param  string  $actorType  student, tutor or admin
     *
     * @throws BookingException
     */
    public function cancel(Booking $booking, User $actor, string $actorType, ?string $reason = null): Booking
    {
        if ($booking->status === BookingStatus::Confirmed && $booking->starts_at->isPast() && $actorType !== 'admin') {
            throw new BookingException('A session that has already started cannot be cancelled.');
        }

        return $this->cancelWith($booking, $actor, $actorType, $reason);
    }

    /**
     * An unpaid hold ran out. Frees the slot; nothing was charged.
     */
    public function expireHold(Booking $booking): Booking
    {
        return $this->transition($booking, BookingStatus::Cancelled, null, 'system', 'hold_expired', [
            'cancelled_by' => 'system',
            'cancel_reason' => 'The payment was not completed in time.',
            'cancelled_at' => now(),
        ], onlyIf: fn (Booking $locked) => $locked->status === BookingStatus::Held && $locked->isHoldExpired());
    }

    /**
     * The tutor did not answer in time. The student is refunded in full.
     */
    public function expireRequest(Booking $booking): Booking
    {
        return $this->transition($booking, BookingStatus::Cancelled, null, 'system', 'tutor_did_not_respond', [
            'cancelled_by' => 'system',
            'cancel_reason' => 'The tutor did not respond in time.',
            'cancelled_at' => now(),
            'refund_percent' => 100,
        ], onlyIf: fn (Booking $locked) => $locked->status === BookingStatus::PendingApproval
            && $locked->respond_by !== null
            && $locked->respond_by->isPast());
    }

    /**
     * The session took place. Counts towards the tutor's completed sessions.
     */
    public function complete(Booking $booking): Booking
    {
        return DB::transaction(function () use ($booking) {
            $locked = $this->lock($booking);

            if ($locked->status !== BookingStatus::Confirmed) {
                return $locked;
            }

            $buffer = $this->settings->escrowBufferDays();

            $this->move($locked, BookingStatus::Completed, null, 'system', 'session_completed', [
                'completed_at' => now(),
                'release_at' => now()->addDays($buffer),
            ]);

            $locked->profile()->increment('sessions_completed');

            if ($buffer === 0) {
                $this->ledger->release($locked);
            }

            return $locked;
        });
    }

    /**
     * The tutor never joined. The student is refunded in full.
     */
    public function markTutorNoShow(Booking $booking): Booking
    {
        return $this->transition($booking, BookingStatus::Cancelled, null, 'system', 'tutor_no_show', [
            'cancelled_by' => 'system',
            'cancel_reason' => 'The tutor did not join the session.',
            'cancelled_at' => now(),
            'refund_percent' => 100,
        ], onlyIf: fn (Booking $locked) => $locked->status === BookingStatus::Confirmed);
    }

    /**
     * Move a confirmed booking to a new time; the status stays "confirmed".
     */
    public function applyReschedule(Booking $booking, CarbonImmutable $newStart, CarbonImmutable $newEnd, ?User $actor, string $actorType): Booking
    {
        return DB::transaction(function () use ($booking, $newStart, $newEnd, $actor, $actorType) {
            $locked = $this->lock($booking);

            if ($locked->status !== BookingStatus::Confirmed) {
                throw new BookingException('Only a confirmed session can be moved.');
            }

            $previous = $locked->starts_at->toIso8601String();
            $locked->update(['starts_at' => $newStart, 'ends_at' => $newEnd]);

            BookingEvent::create([
                'booking_id' => $locked->id,
                'from_status' => $locked->status,
                'to_status' => $locked->status,
                'actor_id' => $actor?->id,
                'actor_type' => $actorType,
                'reason' => 'rescheduled',
                'meta' => ['from' => $previous, 'to' => $newStart->toIso8601String()],
            ]);

            return $locked;
        });
    }

    /**
     * @param  array<string, mixed>  $attributes
     * @param  callable(Booking): bool|null  $onlyIf  Skip silently when false, e.g. when another process got there first
     *
     * @throws BookingException
     */
    public function transition(Booking $booking, BookingStatus $to, ?User $actor, string $actorType, ?string $reason = null, array $attributes = [], ?callable $onlyIf = null): Booking
    {
        return DB::transaction(function () use ($booking, $to, $actor, $actorType, $reason, $attributes, $onlyIf) {
            $locked = $this->lock($booking);

            if ($onlyIf !== null && ! $onlyIf($locked)) {
                return $locked;
            }

            $this->move($locked, $to, $actor, $actorType, $reason, $attributes);

            return $locked;
        });
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function confirmOrRequest(Booking $booking, array $attributes, bool $fromCredit = false): Booking
    {
        $booking->fill(array_intersect_key($attributes, ['tax_minor' => 1]));
        $this->ledger->recordPayment($booking, $fromCredit);

        if ($booking->approval_mode === 'manual') {
            $this->move($booking, BookingStatus::PendingApproval, null, 'system', 'paid', $attributes + [
                'hold_expires_at' => null,
                'respond_by' => now()->addHours((int) $this->settings->get('booking.request_response_hours', 24)),
            ]);
        } else {
            $this->move($booking, BookingStatus::Confirmed, null, 'system', 'paid', $attributes + [
                'hold_expires_at' => null,
                'confirmed_at' => now(),
            ]);
        }

        return $booking;
    }

    private function cancelWith(Booking $booking, User $actor, string $actorType, ?string $reason): Booking
    {
        return DB::transaction(function () use ($booking, $actor, $actorType, $reason) {
            $locked = $this->lock($booking);
            $refund = $this->refunds->percentFor($locked, $actorType);

            $this->move($locked, BookingStatus::Cancelled, $actor, $actorType, 'cancelled', [
                'cancelled_by' => $actorType,
                'cancel_reason' => $reason,
                'cancelled_at' => now(),
                'refund_percent' => $locked->status === BookingStatus::Held ? null : $refund,
            ]);

            return $locked;
        });
    }

    /**
     * @param  array<string, mixed>  $attributes
     *
     * @throws BookingException
     */
    private function move(Booking $booking, BookingStatus $to, ?User $actor, string $actorType, ?string $reason, array $attributes = []): void
    {
        $from = $booking->status;

        if (! $from->canMoveTo($to)) {
            throw new BookingException("A {$from->label()} booking cannot become {$to->label()}.");
        }

        $booking->update($attributes + ['status' => $to]);

        if ($to === BookingStatus::Cancelled && $booking->paid_at !== null) {
            $this->ledger->recordCancellation($booking, (int) ($booking->refund_percent ?? 100));
        }

        BookingEvent::create([
            'booking_id' => $booking->id,
            'from_status' => $from->value,
            'to_status' => $to->value,
            'actor_id' => $actor?->id,
            'actor_type' => $actorType,
            'reason' => $reason,
        ]);

        DB::afterCommit(fn () => BookingStatusChanged::dispatch($booking->fresh(), $from, $to, $actorType, $reason));
    }

    private function lock(Booking $booking): Booking
    {
        return Booking::query()->whereKey($booking->id)->lockForUpdate()->firstOrFail();
    }

    private function slotIsStillFree(Booking $booking): bool
    {
        // Group seats don't collide with each other; capacity is what matters.
        if ($booking->type === 'group' && $booking->group_session_id !== null) {
            $session = $booking->groupSession()->first();

            return $session !== null
                && in_array($session->status->value, GroupSessionStatus::bookable(), true)
                && $session->paidSeats() < $session->max_participants;
        }

        return ! Booking::query()
            ->blocking()
            ->where('profile_id', $booking->profile_id)
            ->whereKeyNot($booking->id)
            ->where('starts_at', '<', $booking->ends_at)
            ->where('ends_at', '>', $booking->starts_at)
            ->exists();
    }
}
