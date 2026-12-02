<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\LedgerService;

/**
 * Pays tutors once the escrow buffer after a completed session has passed.
 */
class ReleaseEscrowTask implements TickTask
{
    public function __construct(private readonly LedgerService $ledger) {}

    public function name(): string
    {
        return 'release-escrow';
    }

    public function run(CarbonImmutable $now): int
    {
        $handled = 0;

        Booking::query()
            ->with('profile')
            ->where('status', BookingStatus::Completed->value)
            ->whereNull('released_at')
            ->where('price_minor', '>', 0)
            ->where('release_at', '<=', $now)
            ->orderBy('id')
            ->each(function (Booking $booking) use (&$handled) {
                $this->ledger->release($booking);
                $handled++;
            }, 100);

        return $handled;
    }
}
