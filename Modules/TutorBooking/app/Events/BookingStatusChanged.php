<?php

namespace Modules\TutorBooking\Events;

use Illuminate\Foundation\Events\Dispatchable;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;

/**
 * A booking moved to a new status. Notifications and, later, money
 * movements react to this instead of being wired into the lifecycle.
 */
class BookingStatusChanged
{
    use Dispatchable;

    public function __construct(
        public readonly Booking $booking,
        public readonly ?BookingStatus $from,
        public readonly BookingStatus $to,
        public readonly string $actorType,
        public readonly ?string $reason = null,
    ) {}
}
