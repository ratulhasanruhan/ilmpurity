<?php

namespace Modules\TutorBooking\Support;

/**
 * What a session costs a particular student, before tax.
 */
final readonly class Quote
{
    public function __construct(
        public int $durationMin,
        public int $rateMinor,
        public int $listPriceMinor,
        public int $priceMinor,
        public bool $isTrial,
        public bool $isFreeFirst,
        public string $currency,
    ) {}
}
