<?php

namespace Modules\Store\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Shipping details held between "Checkout" and the gateway redirecting back.
 * One row per user; consumed (deleted) when the order is created.
 */
class ProductShippingDraft extends Model
{
    protected $fillable = [
        'user_id',
        'product_id',
        'quantity',
        'name',
        'phone',
        'address',
        'city',
        'postal_code',
    ];
}
