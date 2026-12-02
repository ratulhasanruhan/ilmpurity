<?php

namespace Modules\TutorBooking\Support;

use Carbon\CarbonImmutable;

/**
 * Outcome of one tick: what ran, how much it did and what failed.
 */
final readonly class TickReport
{
    /**
     * @param  array<string, int>  $handled  Items handled per task name.
     * @param  array<string, string>  $errors  Error message per failed task name.
     */
    public function __construct(
        public CarbonImmutable $ranAt,
        public string $source,
        public array $handled,
        public array $errors,
        public int $durationMs,
    ) {}

    /**
     * @return array{ran_at: string, source: string, handled: array<string, int>, errors: array<string, string>, duration_ms: int}
     */
    public function toArray(): array
    {
        return [
            'ran_at' => $this->ranAt->toIso8601String(),
            'source' => $this->source,
            'handled' => $this->handled,
            'errors' => $this->errors,
            'duration_ms' => $this->durationMs,
        ];
    }
}
