<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Services\RescheduleService;

class ExpireRescheduleRequestsTask implements TickTask
{
    public function __construct(private readonly RescheduleService $reschedules) {}

    public function name(): string
    {
        return 'expire-reschedule-requests';
    }

    public function run(CarbonImmutable $now): int
    {
        return $this->reschedules->expireStale();
    }
}
