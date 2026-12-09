<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\GroupSessionStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\BookingEvent;
use Modules\TutorBooking\Models\GroupSession;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\GroupSessionCancelledNotification;
use Modules\TutorBooking\Notifications\GroupSessionConfirmedNotification;

/**
 * Group sessions: one tutor, many paid seats. Every seat is a normal
 * tutoring_bookings row (type 'group'), so payments, reminders, the ledger
 * and every dashboard keep working unchanged.
 */
class GroupSessionService
{
    public function __construct(
        private readonly TutoringSettings $settings,
        private readonly BookingLifecycleService $lifecycle,
        private readonly MailConfigurator $mail,
    ) {}

    /**
     * Create a session for a tutor (or for any tutor, when $actor is admin).
     *
     * @param  array<string, mixed>  $data
     *
     * @throws BookingException
     */
    public function create(TutorProfile $profile, array $data): GroupSession
    {
        if (! $profile->isApproved()) {
            throw new BookingException('Only an approved tutor can run group sessions.');
        }

        $startsAt = CarbonImmutable::parse($data['starts_at'])->utc();
        $deadline = CarbonImmutable::parse($data['booking_deadline'])->utc();
        $endsAt = $startsAt->addMinutes((int) $data['duration_min']);

        if ($endsAt->isPast()) {
            throw new BookingException('The session time has already passed.');
        }

        if ($deadline->greaterThan($startsAt)) {
            throw new BookingException('The booking deadline must be before the session starts.');
        }

        // The tutor cannot run a group session over something already booked.
        $clash = Booking::query()
            ->blocking()
            ->where('profile_id', $profile->id)
            ->where('starts_at', '<', $endsAt)
            ->where('ends_at', '>', $startsAt)
            ->exists();

        if ($clash) {
            throw new BookingException('You already have a booking in that time. Pick another slot.');
        }

        $session = GroupSession::create([
            'profile_id' => $profile->id,
            'subject_id' => $data['subject_id'] ?? null,
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'starts_at' => $startsAt,
            'ends_at' => $endsAt,
            'duration_min' => (int) $data['duration_min'],
            'delivery' => $data['delivery'] ?? 'online',
            'location' => ($data['delivery'] ?? 'online') === 'offline' ? ($data['location'] ?? null) : null,
            'min_participants' => (int) $data['min_participants'],
            'max_participants' => (int) $data['max_participants'],
            'price_minor' => (int) round(((float) $data['price']) * 100),
            'currency' => $data['currency'] ?? (app('system')?->fields['selling_currency'] ?? 'BDT'),
            'booking_deadline' => $deadline,
            'status' => GroupSessionStatus::Open,
            'meeting_provider' => ($data['delivery'] ?? 'online') === 'online' ? 'jitsi' : null,
        ]);

        // The room url is derived from the uuid assigned on create.
        if ($session->isOnline()) {
            $session->update(['meeting_url' => $this->roomUrl($session)]);
        }

        return $session;
    }

    /**
     * Editable only while nobody has paid for a seat yet; after that the
     * session can only be cancelled (paid students must not see it change).
     *
     * @param  array<string, mixed>  $data
     *
     * @throws BookingException
     */
    public function update(GroupSession $session, array $data): GroupSession
    {
        if (! in_array($session->status, [GroupSessionStatus::Open, GroupSessionStatus::Confirmed], true)) {
            throw new BookingException('This session can no longer be edited.');
        }

        if ($session->paidSeats() > 0) {
            throw new BookingException('Students have already paid for this session. Cancel it instead.');
        }

        $startsAt = CarbonImmutable::parse($data['starts_at'])->utc();
        $deadline = CarbonImmutable::parse($data['booking_deadline'])->utc();
        $endsAt = $startsAt->addMinutes((int) $data['duration_min']);

        if ($deadline->greaterThan($startsAt)) {
            throw new BookingException('The booking deadline must be before the session starts.');
        }

        $session->update([
            'subject_id' => $data['subject_id'] ?? null,
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'starts_at' => $startsAt,
            'ends_at' => $endsAt,
            'duration_min' => (int) $data['duration_min'],
            'delivery' => $data['delivery'] ?? 'online',
            'location' => ($data['delivery'] ?? 'online') === 'offline' ? ($data['location'] ?? null) : null,
            'min_participants' => (int) $data['min_participants'],
            'max_participants' => (int) $data['max_participants'],
            'price_minor' => (int) round(((float) $data['price']) * 100),
            'booking_deadline' => $deadline,
        ]);

        return $session;
    }

    /**
     * Reserve a seat for the student: a held booking that expires like any
     * other unpaid booking, then the normal checkout takes over.
     *
     * @throws BookingException
     */
    public function bookSeat(User $student, GroupSession $session, ?string $notes = null): Booking
    {
        $profile = $session->profile;

        if ($profile->user_id === $student->id) {
            throw new BookingException('You cannot book a seat in your own session.');
        }

        return DB::transaction(function () use ($student, $session, $profile, $notes) {
            // Serialise seat sales on the session row so two students can
            // never both take the last seat.
            $locked = GroupSession::query()->whereKey($session->id)->lockForUpdate()->firstOrFail();

            // Idempotent for double-clicks: return the live hold if there is one.
            $existing = Booking::query()
                ->where('group_session_id', $locked->id)
                ->where('student_id', $student->id)
                ->where(function ($query) {
                    $query->whereIn('status', [BookingStatus::PendingApproval->value, BookingStatus::Confirmed->value, BookingStatus::Completed->value])
                        ->orWhere(function ($held) {
                            $held->where('status', BookingStatus::Held->value)->where('hold_expires_at', '>', now());
                        });
                })
                ->first();

            if ($existing !== null) {
                if ($existing->status === BookingStatus::Held) {
                    return $existing;
                }

                throw new BookingException('You already have a seat in this session.');
            }

            if (! in_array($locked->status, [GroupSessionStatus::Open, GroupSessionStatus::Confirmed], true)) {
                throw new BookingException('This session is no longer taking bookings.');
            }

            if ($locked->booking_deadline->isPast() || $locked->starts_at->isPast()) {
                throw new BookingException('Booking for this session has closed.');
            }

            if ($locked->blockingSeats() >= $locked->max_participants) {
                throw new BookingException('This session is full.');
            }

            // The student's own calendar must be free at that time.
            $clash = Booking::query()
                ->blocking()
                ->where('student_id', $student->id)
                ->where('starts_at', '<', $locked->ends_at)
                ->where('ends_at', '>', $locked->starts_at)
                ->exists();

            if ($clash) {
                throw new BookingException('You already have a booking at that time.');
            }

            $booking = Booking::create([
                'student_id' => $student->id,
                'profile_id' => $profile->id,
                'subject_id' => $locked->subject_id,
                'group_session_id' => $locked->id,
                'type' => 'group',
                'status' => BookingStatus::Held,
                'starts_at' => $locked->starts_at,
                'ends_at' => $locked->ends_at,
                'duration_min' => $locked->duration_min,
                'list_price_minor' => $locked->price_minor,
                'price_minor' => $locked->price_minor,
                'currency' => $locked->currency,
                'approval_mode' => 'auto',
                'hold_expires_at' => now()->addMinutes($this->settings->holdMinutes()),
                'student_notes' => $notes,
                'meeting_provider' => $locked->meeting_provider,
                'meeting_url' => $locked->meeting_url,
            ]);

            BookingEvent::create([
                'booking_id' => $booking->id,
                'from_status' => null,
                'to_status' => BookingStatus::Held->value,
                'actor_id' => $student->id,
                'actor_type' => 'student',
                'reason' => 'created',
            ]);

            return $booking;
        });
    }

    /**
     * Called after any of the session's bookings changes status: promote the
     * session to confirmed the moment enough seats are paid.
     */
    public function syncAfterBookingChange(Booking $booking): void
    {
        if ($booking->type !== 'group' || $booking->group_session_id === null) {
            return;
        }

        $session = GroupSession::query()->whereKey($booking->group_session_id)->first();

        if ($session === null || $session->status !== GroupSessionStatus::Open) {
            return;
        }

        $confirmed = DB::transaction(function () use ($session) {
            $locked = GroupSession::query()->whereKey($session->id)->lockForUpdate()->firstOrFail();

            if ($locked->status !== GroupSessionStatus::Open || $locked->paidSeats() < $locked->min_participants) {
                return false;
            }

            $locked->update(['status' => GroupSessionStatus::Confirmed, 'confirmed_at' => now()]);

            return true;
        });

        if ($confirmed) {
            $this->notifySessionConfirmed($session->fresh());
        }
    }

    /**
     * End the session: cancel every live booking (paid ones become
     * refund-pending) and tell everyone.
     *
     * @throws BookingException
     */
    public function cancel(GroupSession $session, ?User $actor, string $actorType, string $reason): GroupSession
    {
        if (in_array($session->status, [GroupSessionStatus::Cancelled, GroupSessionStatus::Completed], true)) {
            throw new BookingException('This session has already ended.');
        }

        return DB::transaction(function () use ($session, $actor, $actorType, $reason) {
            $locked = GroupSession::query()->whereKey($session->id)->lockForUpdate()->firstOrFail();

            $locked->update([
                'status' => GroupSessionStatus::Cancelled,
                'cancelled_at' => now(),
                'cancel_reason' => $reason,
            ]);

            $locked->bookings()
                ->whereNotIn('status', [BookingStatus::Cancelled->value, BookingStatus::Completed->value])
                ->get()
                ->each(function (Booking $booking) use ($actor, $actorType, $reason) {
                    $attributes = [
                        'cancelled_by' => $actorType,
                        'cancel_reason' => $reason,
                        'cancelled_at' => now(),
                    ];

                    // A paid seat on a cancelled session is refunded in full;
                    // the money is returned manually, tracked by refund_status.
                    if ($booking->status !== BookingStatus::Held) {
                        $attributes += ['refund_percent' => 100, 'refund_status' => 'pending'];
                    }

                    $this->lifecycle->transition($booking, BookingStatus::Cancelled, $actor, $actorType, 'group_session_cancelled', $attributes);
                });

            $this->notifySessionCancelled($locked->fresh(), $reason);

            return $locked;
        });
    }

    /**
     * Tick work: sessions still open past their deadline did not reach the
     * minimum (reaching it confirms a session immediately), so cancel them.
     * Confirmed sessions that ran their course complete here.
     */
    public function processDueSessions(CarbonImmutable $now): int
    {
        $handled = 0;

        GroupSession::query()
            ->where('status', GroupSessionStatus::Open->value)
            ->where('booking_deadline', '<=', $now)
            ->orderBy('id')
            ->each(function (GroupSession $session) use (&$handled) {
                $this->cancel($session, null, 'system', 'Minimum participants were not reached by the booking deadline.');
                $handled++;
            }, 50);

        GroupSession::query()
            ->where('status', GroupSessionStatus::Confirmed->value)
            ->where('ends_at', '<=', $now)
            ->orderBy('id')
            ->update([
                'status' => GroupSessionStatus::Completed->value,
                'completed_at' => $now,
            ]);

        return $handled;
    }

    /**
     * The shared room for everyone in this session; same secret scheme as
     * one-to-one Jitsi rooms.
     */
    private function roomUrl(?GroupSession $session): string
    {
        if ($session === null) {
            return '';
        }

        $domain = trim((string) $this->settings->get('sessions.jitsi_domain', 'meet.jit.si'), '/');
        $room = 'tutoring-group-'.substr(hash_hmac('sha256', $session->uuid, (string) config('app.key')), 0, 24);

        return "https://{$domain}/{$room}";
    }

    private function notifySessionConfirmed(GroupSession $session): void
    {
        $this->mail->ensureConfigured();
        $session->loadMissing('profile.user');
        $notification = new GroupSessionConfirmedNotification($session);

        $session->profile->user->notify($notification);
        $session->bookings()
            ->whereIn('status', [BookingStatus::Confirmed->value, BookingStatus::PendingApproval->value])
            ->with('student')
            ->get()
            ->each(fn (Booking $booking) => $booking->student->notify($notification));
    }

    private function notifySessionCancelled(GroupSession $session, string $reason): void
    {
        $this->mail->ensureConfigured();
        $session->loadMissing('profile.user');
        $notification = new GroupSessionCancelledNotification($session, $reason);

        $session->profile->user->notify($notification);
        $session->bookings()->with('student')->get()
            ->each(fn (Booking $booking) => $booking->student->notify($notification));
    }
}
