<?php

namespace App\Contracts;

use App\Models\User;

/**
 * A module that pays instructors for something other than courses.
 *
 * Payout screens add the released earnings of every source to the course
 * earnings, so an instructor sees one balance and one withdrawal flow. Bind an
 * implementation and tag it with this interface:
 *
 *     $this->app->tag(MyEarningsSource::class, EarningsSource::class);
 */
interface EarningsSource
{
    /**
     * Lifetime earnings of the user that are free to withdraw (released from
     * escrow), before payouts are deducted. May be reduced by clawbacks.
     */
    public function releasedEarnings(User $user): float;
}
