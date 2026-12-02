<?php

namespace Modules\TutorBooking\Contracts;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * Time a tutor is already committed to, which the slot engine must not offer.
 *
 * The booking engine supplies the real implementation (confirmed and pending
 * bookings plus unexpired holds). Until then nothing is busy.
 */
interface BusyIntervalSource
{
    /**
     * @param  int|null  $exceptBookingId  A booking to ignore, e.g. the one being rescheduled
     * @return array<int, array{0: CarbonImmutable, 1: CarbonImmutable}> [start, end] pairs in UTC
     */
    public function intervals(TutorProfile $profile, CarbonImmutable $fromUtc, CarbonImmutable $toUtc, ?int $exceptBookingId = null): array;
}
