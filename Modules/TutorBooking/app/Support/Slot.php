<?php

namespace Modules\TutorBooking\Support;

use Carbon\CarbonImmutable;

/**
 * One bookable start time. Instants are UTC; the browser formats them in the
 * viewer's own time zone.
 */
final readonly class Slot
{
    public function __construct(
        public CarbonImmutable $start,
        public CarbonImmutable $end,
    ) {}

    /**
     * @return array{starts_at: string, ends_at: string}
     */
    public function toArray(): array
    {
        return [
            'starts_at' => $this->start->toIso8601ZuluString(),
            'ends_at' => $this->end->toIso8601ZuluString(),
        ];
    }
}
