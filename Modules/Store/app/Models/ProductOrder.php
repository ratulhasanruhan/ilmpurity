<?php

namespace Modules\Store\Models;

use App\Models\BaseModel;
use App\Models\Instructor;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\Billing\Models\PaymentHistory;
use Modules\Store\Enums\ProductOrderStatus;
use Modules\Store\Enums\ProductPaymentStatus;
use Modules\Store\Enums\ProductType;

/**
 * @property User $user
 * @property Product $product
 * @property Instructor $instructor
 * @property ProductType $type
 * @property ProductOrderStatus $status
 * @property ProductPaymentStatus $payment_status
 */
class ProductOrder extends BaseModel
{
    use HasFactory;

    protected $fillable = [
        'order_number',
        'type',
        'status',
        'payment_status',
        'quantity',
        'unit_price',
        'subtotal',
        'discount',
        'tax',
        'delivery_fee',
        'total',
        'coupon_code',
        'shipping_name',
        'shipping_phone',
        'shipping_address',
        'shipping_city',
        'shipping_postal_code',
        'payment_history_id',
        'options',
        'delivered_at',
        'canceled_at',
        'user_id',
        'product_id',
        'instructor_id',
    ];

    protected $casts = [
        'type' => ProductType::class,
        'status' => ProductOrderStatus::class,
        'payment_status' => ProductPaymentStatus::class,
        'unit_price' => 'decimal:2',
        'subtotal' => 'decimal:2',
        'discount' => 'decimal:2',
        'tax' => 'decimal:2',
        'delivery_fee' => 'decimal:2',
        'total' => 'decimal:2',
        'options' => 'array',
        'delivered_at' => 'datetime',
        'canceled_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        parent::booted();

        static::created(function (self $order) {
            if (! $order->order_number) {
                $order->order_number = 'ORD-'.str_pad((string) $order->id, 6, '0', STR_PAD_LEFT);
                $order->saveQuietly();
            }
        });
    }

    public function isPhysical(): bool
    {
        return $this->type === ProductType::PHYSICAL;
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class);
    }

    public function paymentHistory(): BelongsTo
    {
        return $this->belongsTo(PaymentHistory::class);
    }

    // ==================== Query Scopes ====================

    public function scopeOfUser(Builder $query, int $userId): Builder
    {
        return $query->where('user_id', $userId);
    }

    public function scopeOfProduct(Builder $query, int $productId): Builder
    {
        return $query->where('product_id', $productId);
    }

    public function scopeOfInstructor(Builder $query, int $instructorId): Builder
    {
        return $query->where('instructor_id', $instructorId);
    }
}
