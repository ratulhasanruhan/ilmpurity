<?php

namespace Modules\TutorBooking\Services;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Support\TickReport;
use Throwable;

/**
 * Runs the module's time-based work (hold expiry, no-shows, escrow release,
 * reminders). No cron or scheduler is needed.
 *
 * It runs after the response of any web request, at most once per interval
 * (see RunTickFallback), or when an admin runs it by hand. Every task is
 * idempotent, and any request that reads a booking also applies the same
 * expiry rules lazily, so correctness never depends on how often this runs;
 * it only makes notifications and payouts timely.
 */
class TickService
{
    public const LAST_RUN_KEY = 'tutoring.tick.last';

    private const THROTTLE_KEY = 'tutoring.tick.throttle';

    private const LOCK_KEY = 'tutoring.tick.running';

    /**
     * @param  array<int, class-string<TickTask>>|null  $tasks  Defaults to config('tutorbooking.tick_tasks').
     */
    public function __construct(private ?array $tasks = null) {}

    /**
     * Run every task now.
     *
     * One failing task never blocks the others; its error is reported instead.
     */
    public function run(string $source = 'manual'): TickReport
    {
        $startedAt = microtime(true);
        $now = CarbonImmutable::now();
        $handled = [];
        $errors = [];

        foreach ($this->tasks() as $class) {
            $task = app($class);

            try {
                $handled[$task->name()] = $task->run($now);
            } catch (Throwable $exception) {
                $errors[$task->name()] = $exception->getMessage();
                Log::channel('stack')->error('Tutoring tick task failed', [
                    'task' => $task->name(),
                    'exception' => $exception,
                ]);
            }
        }

        $report = new TickReport($now, $source, $handled, $errors, (int) round((microtime(true) - $startedAt) * 1000));

        Cache::forever(self::LAST_RUN_KEY, $report->toArray());

        // Any tick, automatic or by hand, counts: the next automatic run waits
        // a full interval.
        Cache::put(self::THROTTLE_KEY, true, (int) config('tutorbooking.tick_interval', 60));

        return $report;
    }

    /**
     * Run at most once per interval, and never two ticks at the same time.
     *
     * @return TickReport|null null when it was throttled or another tick is running
     */
    public function runThrottled(string $source = 'web'): ?TickReport
    {
        $interval = (int) config('tutorbooking.tick_interval', 60);

        if (! Cache::add(self::THROTTLE_KEY, true, $interval)) {
            return null;
        }

        $lock = Cache::lock(self::LOCK_KEY, 120);

        if (! $lock->get()) {
            return null;
        }

        try {
            return $this->run($source);
        } finally {
            $lock->release();
        }
    }

    /**
     * @return array{ran_at: string, source: string, handled: array<string, int>, errors: array<string, string>, duration_ms: int}|null
     */
    public function lastRun(): ?array
    {
        return Cache::get(self::LAST_RUN_KEY);
    }

    /**
     * @return array<int, class-string<TickTask>>
     */
    private function tasks(): array
    {
        return $this->tasks ?? config('tutorbooking.tick_tasks', []);
    }
}
