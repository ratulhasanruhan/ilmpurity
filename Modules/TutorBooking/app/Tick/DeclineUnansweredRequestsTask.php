<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\BookingLifecycleService;

/**
 * Cancels paid requests a tutor never answered, so the student is not left waiting.
 */
class DeclineUnansweredRequestsTask implements TickTask
{
    public function __construct(private readonly BookingLifecycleService $lifecycle) {}

    public function name(): string
    {
        return 'decline-unanswered-requests';
    }

    public function run(CarbonImmutable $now): int
    {
        $handled = 0;

        Booking::query()
            ->where('status', BookingStatus::PendingApproval->value)
            ->where('respond_by', '<=', $now)
            ->orderBy('id')
            ->each(function (Booking $booking) use (&$handled) {
                $this->lifecycle->expireRequest($booking);
                $handled++;
            }, 100);

        return $handled;
    }
}
