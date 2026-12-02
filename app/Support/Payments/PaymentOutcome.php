<?php

namespace App\Support\Payments;

use Closure;
use Modules\Billing\Models\PaymentHistory;

/**
 * What a Payable reports back after fulfilling a payment.
 *
 * Billing records the payment history row from this and sends the buyer to
 * the return URL. Revenue figures are the payable's responsibility: it may
 * leave them null (for example while the money is held in escrow).
 */
final readonly class PaymentOutcome
{
    /**
     * @param  class-string  $purchaseType  Morph class stored on the payment history.
     * @param  array<string, mixed>  $historyData  Extra payment history columns, e.g. admin_revenue.
     * @param  Closure(PaymentHistory): void|null  $afterRecorded  Runs once the history row exists.
     */
    public function __construct(
        public string $purchaseType,
        public int|string $purchaseId,
        public ?string $contentName = null,
        public array $historyData = [],
        public ?string $returnUrl = null,
        public ?Closure $afterRecorded = null,
    ) {}
}
