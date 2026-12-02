<?php

namespace Modules\Store\Services;

use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Modules\Billing\Models\PaymentHistory;
use Modules\Store\Enums\ProductOrderStatus;
use Modules\Store\Enums\ProductPaymentStatus;
use Modules\Store\Enums\ProductType;
use Modules\Store\Models\Product;
use Modules\Store\Models\ProductOrder;
use Modules\Store\Models\ProductShippingDraft;
use Modules\Store\Notifications\NewProductOrderNotification;
use Modules\Store\Notifications\ProductOrderStatusNotification;

class ProductOrderService
{
    public function getOrderByProduct(int $productId, int $userId): ?ProductOrder
    {
        return ProductOrder::ofProduct($productId)->ofUser($userId)->first();
    }

    public function getOrders(array $data): LengthAwarePaginator|Collection
    {
        $pageNumber = array_key_exists('product_orders_page', $data) ? intval($data['product_orders_page']) : 1;
        $perPage = array_key_exists('product_orders_per_page', $data) ? intval($data['product_orders_per_page']) : 10;

        $orders = ProductOrder::when(array_key_exists('relations', $data), function ($query) use ($data) {
            return $query->with($data['relations']);
        })
            ->when(array_key_exists('user_id', $data) && $data['user_id'], function ($query) use ($data) {
                return $query->ofUser($data['user_id']);
            })
            ->when(isset($data['instructor_id']) && $data['instructor_id'] !== '', function ($query) use ($data) {
                return $query->ofInstructor($data['instructor_id']);
            })
            ->when(! empty($data['status']) && $data['status'] !== 'all', function ($query) use ($data) {
                return $query->where('status', $data['status']);
            })
            ->when(! empty($data['payment_status']) && $data['payment_status'] !== 'all', function ($query) use ($data) {
                return $query->where('payment_status', $data['payment_status']);
            })
            ->when(! empty($data['type']) && $data['type'] !== 'all', function ($query) use ($data) {
                return $query->where('type', $data['type']);
            })
            ->when(! empty($data['date_from']), function ($query) use ($data) {
                return $query->whereDate('created_at', '>=', $data['date_from']);
            })
            ->when(! empty($data['date_to']), function ($query) use ($data) {
                return $query->whereDate('created_at', '<=', $data['date_to']);
            })
            ->when(! empty($data['product_orders_search']), function ($query) use ($data) {
                $term = '%'.$data['product_orders_search'].'%';

                return $query->where(function ($q) use ($term) {
                    $q->where('order_number', 'like', $term)
                        ->orWhereHas('user', fn ($u) => $u->where('name', 'like', $term)->orWhere('email', 'like', $term));
                });
            });

        if (array_key_exists('paginate', $data) && $data['paginate']) {
            return $orders->paginate($perPage, ['*'], 'product_orders_page', $pageNumber);
        }

        return $orders->get();
    }

    public function createOrder(array $data): ProductOrder
    {
        return ProductOrder::create($data);
    }

    public function createFreeOrder(Product $product, int $userId): ProductOrder
    {
        return $this->createOrder([
            'quantity' => 1,
            'unit_price' => 0,
            'subtotal' => 0,
            'discount' => 0,
            'tax' => 0,
            'total' => 0,
            'user_id' => $userId,
            'product_id' => $product->id,
            'instructor_id' => $product->instructor_id,
        ]);
    }

    /**
     * Create the order for a physical product, reserving its stock.
     *
     * `$unpaid` is for offline payments, where the admin confirms the money
     * later; the order exists straight away so the address is never lost.
     *
     * @param  array<string, mixed>  $amounts  unit_price, subtotal, discount, tax, delivery_fee, total, coupon_code
     */
    public function createPhysicalOrder(
        Product $product,
        int $userId,
        int $quantity,
        array $amounts,
        ?ProductShippingDraft $shipping,
        bool $unpaid,
    ): ProductOrder {
        return DB::transaction(function () use ($product, $userId, $quantity, $amounts, $shipping, $unpaid) {
            $reserved = $product->decrementStock($quantity);

            // An unpaid (offline) order must not oversell. For an online order the
            // money has already been taken, so keep the order and let the seller
            // sort the shortfall out rather than losing the purchase.
            if (! $reserved && $unpaid) {
                throw new \RuntimeException('Not enough stock available for this product.');
            }

            if (! $reserved) {
                report(new \RuntimeException("Product {$product->id} oversold: paid order created without stock."));
            }

            return $this->createOrder([
                ...$amounts,
                'type' => ProductType::PHYSICAL->value,
                'status' => ProductOrderStatus::PLACED->value,
                'payment_status' => ($unpaid ? ProductPaymentStatus::UNPAID : ProductPaymentStatus::PAID)->value,
                'quantity' => $quantity,
                'shipping_name' => $shipping?->name,
                'shipping_phone' => $shipping?->phone,
                'shipping_address' => $shipping?->address,
                'shipping_city' => $shipping?->city,
                'shipping_postal_code' => $shipping?->postal_code,
                'user_id' => $userId,
                'product_id' => $product->id,
                'instructor_id' => $product->instructor_id,
            ]);
        });
    }

    public function notifySellerOfNewOrder(ProductOrder $order): void
    {
        $seller = $order->instructor?->user;

        if ($seller) {
            rescue(fn () => $seller->notify(new NewProductOrderNotification($order->loadMissing('product:id,title'))));
        }
    }

    /**
     * Move an order to a new status, enforcing the allowed transitions.
     * Cancelling a physical order returns its units to stock.
     *
     * @throws \InvalidArgumentException when the transition is not allowed
     */
    public function updateStatus(ProductOrder $order, ProductOrderStatus $status): ProductOrder
    {
        if ($order->status === $status) {
            return $order;
        }

        if (! $order->status->canTransitionTo($status)) {
            throw new \InvalidArgumentException("An order cannot move from {$order->status->getLabel()} to {$status->getLabel()}.");
        }

        DB::transaction(function () use ($order, $status) {
            $order->status = $status;

            if ($status === ProductOrderStatus::DELIVERED) {
                $order->delivered_at = now();
            }

            if ($status === ProductOrderStatus::CANCELED) {
                $order->canceled_at = now();

                if ($order->isPhysical()) {
                    $order->product?->restoreStock($order->quantity);
                }
            }

            $order->save();
        });

        $this->notifyBuyer($order);

        return $order;
    }

    public function markAsPaid(ProductOrder $order): ProductOrder
    {
        $order->update(['payment_status' => ProductPaymentStatus::PAID->value]);

        return $order;
    }

    /**
     * Offline payment confirmed by an admin. Returns false when the payment
     * has no linked order (digital offline purchases create theirs on verify).
     */
    public function markPaymentVerified(PaymentHistory $payment): bool
    {
        $order = ProductOrder::where('payment_history_id', $payment->id)->first();

        if (! $order) {
            return false;
        }

        $this->markAsPaid($order);

        return true;
    }

    /**
     * Offline payment rejected: cancel the order and free its stock.
     */
    public function cancelForRejectedPayment(PaymentHistory $payment): void
    {
        $order = ProductOrder::where('payment_history_id', $payment->id)->first();

        if ($order && $order->status !== ProductOrderStatus::CANCELED && $order->status !== ProductOrderStatus::DELIVERED) {
            $this->updateStatus($order, ProductOrderStatus::CANCELED);
        }
    }

    private function notifyBuyer(ProductOrder $order): void
    {
        $buyer = $order->user ?? User::find($order->user_id);

        if ($buyer) {
            rescue(fn () => $buyer->notify(new ProductOrderStatusNotification($order->loadMissing('product:id,title'))));
        }
    }
}
