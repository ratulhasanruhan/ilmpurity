<?php

namespace App\Support\Payments;

/**
 * What a gateway knows about a confirmed payment.
 */
final readonly class PaymentContext
{
    public function __construct(
        public string $itemId,
        public int|string $userId,
        public string $paymentMethod,
        public string $transactionId,
        public float $taxAmount,
        public float $totalPrice,
        public ?string $couponCode,
    ) {}

    /**
     * Offline payments are only a submitted proof until an admin verifies them.
     */
    public function isOffline(): bool
    {
        return $this->paymentMethod === 'offline';
    }
}
