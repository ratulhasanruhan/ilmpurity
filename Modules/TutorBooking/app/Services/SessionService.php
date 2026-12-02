<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Contracts\MeetingProvider;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Attendance;
use Modules\TutorBooking\Models\Booking;

/**
 * Letting participants into the session room, and recording that they came.
 */
class SessionService
{
    public function __construct(
        private readonly MeetingProvider $meetings,
        private readonly TutoringSettings $settings,
    ) {}

    /**
     * The room opens a few minutes before the start and closes when the
     * session is supposed to end.
     */
    public function isOpen(Booking $booking): bool
    {
        return $booking->status === BookingStatus::Confirmed
            && now()->greaterThanOrEqualTo($this->opensAt($booking))
            && now()->lessThan($booking->ends_at);
    }

    public function opensAt(Booking $booking): Carbon
    {
        return Carbon::instance($booking->starts_at)->subMinutes((int) $this->settings->get('booking.early_join_minutes', 10));
    }

    /**
     * Log the arrival and return where to go.
     *
     * @throws BookingException
     */
    public function join(Booking $booking, User $user): string
    {
        if ($booking->status !== BookingStatus::Confirmed) {
            throw new BookingException('This session is not confirmed.');
        }

        if (! $this->isOpen($booking)) {
            throw new BookingException(now()->lessThan($this->opensAt($booking))
                ? 'The room opens a few minutes before the session starts.'
                : 'This session has ended.');
        }

        $role = $booking->isTutor($user) ? 'tutor' : 'student';

        DB::transaction(function () use ($booking, $user, $role) {
            $attendance = Attendance::query()
                ->where('booking_id', $booking->id)
                ->where('user_id', $user->id)
                ->lockForUpdate()
                ->first();

            if ($attendance === null) {
                Attendance::create([
                    'booking_id' => $booking->id,
                    'user_id' => $user->id,
                    'role' => $role,
                    'first_joined_at' => now(),
                    'last_joined_at' => now(),
                ]);

                return;
            }

            $attendance->update(['last_joined_at' => now(), 'joins' => $attendance->joins + 1]);
        });

        if ($booking->meeting_url === null) {
            $booking->update([
                'meeting_provider' => $this->meetings->name(),
                'meeting_url' => $this->meetings->roomUrl($booking),
            ]);
        }

        return $booking->meeting_url;
    }

    public function tutorAttended(Booking $booking): bool
    {
        return Attendance::query()->where('booking_id', $booking->id)->where('role', 'tutor')->exists();
    }
}
