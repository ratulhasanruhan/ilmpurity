<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\BookingLifecycleService;

/**
 * Releases unpaid holds whose time ran out.
 */
class ExpireHoldsTask implements TickTask
{
    public function __construct(private readonly BookingLifecycleService $lifecycle) {}

    public function name(): string
    {
        return 'expire-holds';
    }

    public function run(CarbonImmutable $now): int
    {
        $handled = 0;

        Booking::query()
            ->where('status', BookingStatus::Held->value)
            ->where('hold_expires_at', '<=', $now)
            ->orderBy('id')
            ->each(function (Booking $booking) use (&$handled) {
                $this->lifecycle->expireHold($booking);
                $handled++;
            }, 100);

        return $handled;
    }
}
