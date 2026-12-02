<?php

namespace Modules\Store\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Modules\Store\Models\Product;
use Modules\Store\Services\ProductShippingDraftService;
use Symfony\Component\HttpFoundation\Response;

/**
 * Runs on the checkout form POST (before any payment gateway takes over).
 * For physical products it validates the shipping address and stock, and
 * parks the details in a draft that PaymentService turns into the order once
 * the gateway redirects back. It is a no-op for every other item type.
 */
class CaptureProductShipping
{
    public function __construct(private ProductShippingDraftService $drafts) {}

    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->isMethod('post') || $request->input('item_type') !== 'product' || ! $request->user()) {
            return $next($request);
        }

        $product = Product::find($request->input('item_id'));

        if (! $product || ! $product->isPhysical()) {
            return $next($request);
        }

        $validated = $request->validate([
            'quantity' => 'required|integer|min:1|max:100',
            'shipping_name' => 'required|string|max:255',
            'shipping_phone' => 'required|string|max:30',
            'shipping_address' => 'required|string|max:1000',
            'shipping_city' => 'required|string|max:255',
            'shipping_postal_code' => 'required|string|max:20',
        ]);

        if ($product->status !== 'approved') {
            return back()->with('error', 'This product is not available for purchase.');
        }

        if (! $product->hasStockFor((int) $validated['quantity'])) {
            return back()->withInput()->with('error', 'Not enough stock available for the requested quantity.');
        }

        $this->drafts->save($request->user()->id, $product->id, [
            'quantity' => (int) $validated['quantity'],
            'name' => $validated['shipping_name'],
            'phone' => $validated['shipping_phone'],
            'address' => $validated['shipping_address'],
            'city' => $validated['shipping_city'],
            'postal_code' => $validated['shipping_postal_code'],
        ]);

        return $next($request);
    }
}
