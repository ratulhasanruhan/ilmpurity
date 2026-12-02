<?php

namespace Modules\TutorBooking\Payments;

use App\Contracts\EarningsSource;
use App\Models\User;
use Modules\TutorBooking\Services\LedgerService;

/**
 * Lets released tutoring earnings show up in the instructor payout screens.
 */
class TutoringEarnings implements EarningsSource
{
    public function __construct(private readonly LedgerService $ledger) {}

    public function releasedEarnings(User $user): float
    {
        return $this->ledger->releasedEarningsMinor($user->id) / 100;
    }
}
