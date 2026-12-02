<?php

namespace Modules\TutorBooking\Contracts;

use Carbon\CarbonImmutable;

/**
 * One unit of time-based work run by TickService.
 *
 * The scheduler, the web fallback and a manual run can all trigger a tick, so
 * a task must be safe to run repeatedly and concurrently: do nothing when
 * there is nothing due, and claim each item atomically.
 */
interface TickTask
{
    /**
     * Short name shown in the tick report.
     */
    public function name(): string;

    /**
     * Process whatever is due at $now and return how many items were handled.
     */
    public function run(CarbonImmutable $now): int;
}
