<?php

namespace Modules\TutorBooking\Console\Commands;

use Illuminate\Console\Command;
use Modules\TutorBooking\Services\LedgerService;

class ReconcileLedgerCommand extends Command
{
    protected $signature = 'tutoring:reconcile';

    protected $description = 'Check that every booking and the whole tutoring ledger balance to zero';

    public function handle(LedgerService $ledger): int
    {
        $unbalanced = $ledger->unbalancedBookings();
        $total = array_sum($ledger->accountTotals());

        foreach ($unbalanced as $bookingId => $imbalance) {
            $this->error("Booking #{$bookingId} is out by {$imbalance} minor units.");
        }

        if ($total !== 0) {
            $this->error("The whole book is out by {$total} minor units.");
        }

        if ($unbalanced === [] && $total === 0) {
            $this->info('The ledger balances.');

            return self::SUCCESS;
        }

        return self::FAILURE;
    }
}
