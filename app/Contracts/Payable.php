<?php

namespace App\Contracts;

use App\Support\Payments\PaymentContext;
use App\Support\Payments\PaymentOutcome;

/**
 * Something a student can pay for through the Billing gateways, beyond the
 * built-in course, exam and product item types.
 *
 * A module registers an implementation with PayableRegistry under a unique
 * type string. Billing then uses it for the checkout page, every gateway and
 * the post-payment bookkeeping, without knowing anything about the module.
 */
interface Payable
{
    /**
     * Unique item type used in checkout URLs, e.g. "tutor_booking".
     */
    public function type(): string;

    /**
     * Resolve the item being bought and price it.
     *
     * The returned shape matches PaymentService::getCheckoutItem(), so the
     * checkout view and every gateway can treat it like any other item.
     * "item" must expose title, thumbnail, short_description, price,
     * discount, discount_price and pricing_type (see CheckoutItem).
     *
     * @return array{item: object, coupon: object|null, quantity: int, originalPrice: float, regularDiscount: float, subtotal: float, taxAmount: float, couponDiscount: float, discountedPrice: float, deliveryFee: float, finalPrice: float}
     */
    public function checkout(string $itemId, ?string $couponCode, ?int $quantity = null): array;

    /**
     * Coupons the buyer can pick from on the checkout page.
     *
     * @return iterable<int, object>
     */
    public function coupons(string $itemId): iterable;

    /**
     * Called once the gateway has confirmed payment (or, for offline
     * payments, once proof has been submitted). Must be idempotent for a
     * given transaction id.
     */
    public function fulfil(PaymentContext $context): PaymentOutcome;

    /**
     * Where to send the buyer when they abandon or fail a payment.
     */
    public function detailsUrl(object $item): string;
}
