<?php

namespace App\Support\Payments;

/**
 * A plain stand-in for the Eloquent item shown on the checkout page, for
 * payables that are not a single model (a booking, a subscription...).
 */
final class CheckoutItem
{
    public bool $discount = false;

    public float $discount_price = 0.0;

    public string $pricing_type = 'paid';

    /** Whether the checkout page offers a coupon box for this item. */
    public bool $supportsCoupons = false;

    /** Whether the offline (manual) payment method may be offered for this item. */
    public bool $supportsOffline = false;

    public function __construct(
        public string $title,
        public float $price,
        public ?string $short_description = null,
        public ?string $thumbnail = null,
        public ?string $checkoutLabel = null,
        public string|int|null $id = null,
    ) {}
}
