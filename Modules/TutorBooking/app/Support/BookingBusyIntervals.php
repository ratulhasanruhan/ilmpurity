<?php

namespace Modules\TutorBooking\Support;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\BusyIntervalSource;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * A tutor's real commitments: confirmed and pending bookings, and unpaid
 * holds that have not expired.
 */
class BookingBusyIntervals implements BusyIntervalSource
{
    public function intervals(TutorProfile $profile, CarbonImmutable $fromUtc, CarbonImmutable $toUtc, ?int $exceptBookingId = null): array
    {
        return Booking::query()
            ->blocking()
            ->where('profile_id', $profile->id)
            ->where('starts_at', '<', $toUtc)
            ->where('ends_at', '>', $fromUtc)
            ->when($exceptBookingId, fn ($query) => $query->whereKeyNot($exceptBookingId))
            ->get(['starts_at', 'ends_at'])
            ->map(fn (Booking $booking) => [
                CarbonImmutable::instance($booking->starts_at)->utc(),
                CarbonImmutable::instance($booking->ends_at)->utc(),
            ])
            ->all();
    }
}
