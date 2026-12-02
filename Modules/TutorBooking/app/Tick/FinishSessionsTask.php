<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\BookingLifecycleService;
use Modules\TutorBooking\Services\SessionService;

/**
 * Settles confirmed sessions whose time is over: completed if the tutor
 * showed up, otherwise cancelled with a full refund. A student who did not
 * show up does not get a refund; the tutor was there and is paid.
 */
class FinishSessionsTask implements TickTask
{
    public function __construct(
        private readonly BookingLifecycleService $lifecycle,
        private readonly SessionService $sessions,
    ) {}

    public function name(): string
    {
        return 'finish-sessions';
    }

    public function run(CarbonImmutable $now): int
    {
        $handled = 0;

        Booking::query()
            ->where('status', BookingStatus::Confirmed->value)
            ->where('ends_at', '<=', $now)
            ->orderBy('id')
            ->each(function (Booking $booking) use (&$handled) {
                if ($this->sessions->tutorAttended($booking)) {
                    $this->lifecycle->complete($booking);
                } else {
                    $this->lifecycle->markTutorNoShow($booking);
                }

                $handled++;
            }, 100);

        return $handled;
    }
}
