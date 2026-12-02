<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\RescheduleStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\RescheduleRequest;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\RescheduleProposedNotification;
use Modules\TutorBooking\Notifications\RescheduleRespondedNotification;
use Modules\TutorBooking\Support\Slot;

/**
 * A tutor proposes a new time; the student accepts or declines it.
 */
class RescheduleService
{
    public function __construct(
        private readonly SlotService $slots,
        private readonly BookingService $bookings,
        private readonly BookingLifecycleService $lifecycle,
        private readonly MailConfigurator $mail,
    ) {}

    /**
     * @throws BookingException
     */
    public function propose(Booking $booking, User $tutor, CarbonImmutable $newStart, ?string $reason = null): RescheduleRequest
    {
        if ($booking->status !== BookingStatus::Confirmed || $booking->starts_at->isPast()) {
            throw new BookingException('Only an upcoming confirmed session can be rescheduled.');
        }

        $slot = $this->freeSlot($booking, $newStart);

        $request = DB::transaction(function () use ($booking, $tutor, $slot, $reason) {
            $booking->rescheduleRequests()
                ->where('status', RescheduleStatus::Pending->value)
                ->update(['status' => RescheduleStatus::Expired->value]);

            return RescheduleRequest::create([
                'booking_id' => $booking->id,
                'proposed_by' => $tutor->id,
                'new_starts_at' => $slot->start,
                'new_ends_at' => $slot->end,
                'status' => RescheduleStatus::Pending,
                'reason' => $reason,
                'expires_at' => $booking->starts_at->copy()->min(now()->addHours(48)),
            ]);
        });

        $this->mail->ensureConfigured();
        $booking->student->notify(new RescheduleProposedNotification($booking, $request));

        return $request;
    }

    /**
     * @throws BookingException
     */
    public function respond(RescheduleRequest $request, User $student, bool $accept): RescheduleRequest
    {
        $booking = $request->booking()->with('profile.user')->firstOrFail();

        if (! $request->isPending()) {
            throw new BookingException('This proposal has expired or was already answered.');
        }

        if ($accept) {
            $slot = $this->freeSlot($booking, CarbonImmutable::instance($request->new_starts_at), (int) $booking->duration_min);

            $this->lifecycle->applyReschedule($booking, $slot->start, $slot->end, $student, 'student');
        }

        $request->update([
            'status' => $accept ? RescheduleStatus::Accepted : RescheduleStatus::Declined,
            'responded_at' => now(),
        ]);

        $this->mail->ensureConfigured();
        $booking->profile->user->notify(new RescheduleRespondedNotification($booking->refresh(), $accept));

        return $request->refresh();
    }

    /**
     * Expire proposals nobody answered.
     */
    public function expireStale(): int
    {
        return RescheduleRequest::query()
            ->where('status', RescheduleStatus::Pending->value)
            ->where('expires_at', '<=', now())
            ->update(['status' => RescheduleStatus::Expired->value]);
    }

    /**
     * The slot the booking would move to, if the tutor and the student are both free then.
     *
     * @throws BookingException
     */
    private function freeSlot(Booking $booking, CarbonImmutable $newStart, ?int $duration = null): Slot
    {
        $duration ??= (int) $booking->duration_min;
        $profile = TutorProfile::query()->with(['availabilityRules', 'availabilityExceptions'])->findOrFail($booking->profile_id);
        $newStart = $newStart->utc();

        $slot = collect($this->slots->between($profile, $newStart, $newStart->addSecond(), $duration, null, $booking->id))
            ->first(fn (Slot $candidate) => $candidate->start->equalTo($newStart));

        if ($slot === null) {
            throw new BookingException('That time is not open in the tutor’s schedule.');
        }

        if (! $this->bookings->studentIsFree($booking->student, $slot->start, $slot->end, $booking->id)) {
            throw new BookingException('The student already has a session at that time.');
        }

        return $slot;
    }
}
