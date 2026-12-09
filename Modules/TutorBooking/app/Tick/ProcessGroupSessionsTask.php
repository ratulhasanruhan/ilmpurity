<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Services\GroupSessionService;

/**
 * Decides group sessions whose booking deadline passed, and completes
 * confirmed sessions that ran their course.
 */
class ProcessGroupSessionsTask implements TickTask
{
    public function __construct(private readonly GroupSessionService $sessions) {}

    public function name(): string
    {
        return 'process-group-sessions';
    }

    public function run(CarbonImmutable $now): int
    {
        return $this->sessions->processDueSessions($now);
    }
}
