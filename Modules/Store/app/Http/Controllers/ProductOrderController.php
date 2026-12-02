<?php

namespace Modules\Store\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Modules\Store\Enums\ProductOrderStatus;
use Modules\Store\Enums\ProductPaymentStatus;
use Modules\Store\Http\Requests\StoreProductOrderRequest;
use Modules\Store\Http\Requests\UpdateProductOrderStatusRequest;
use Modules\Store\Models\Product;
use Modules\Store\Models\ProductOrder;
use Modules\Store\Services\ProductOrderService;

class ProductOrderController extends Controller
{
    public function __construct(
        private ProductOrderService $orderService,
    ) {}

    /**
     * Claim a free product without going through the payment flow.
     */
    public function store(StoreProductOrderRequest $request)
    {
        $product = Product::findOrFail($request->product_id);

        $this->orderService->createFreeOrder($product, $request->user()->id);

        return back()->with('success', 'Product added to your library');
    }

    /**
     * Orders list: every order for admins, own orders for instructors.
     */
    public function index(Request $request)
    {
        $orders = $this->orderService->getOrders([
            ...$request->all(),
            'paginate' => true,
            'relations' => ['product:id,title,slug,thumbnail,type', 'user:id,name,email,photo'],
            ...$this->scopeToSeller(),
        ]);

        return Inertia::render('Store/dashboard/orders/index', [
            'orders' => $orders,
            'statuses' => array_map(fn (ProductOrderStatus $status) => $status->value, ProductOrderStatus::cases()),
        ]);
    }

    /**
     * Legacy "Sales" URL, kept so existing bookmarks still work.
     */
    public function sales()
    {
        return redirect()->route('product-orders.index');
    }

    public function show(ProductOrder $order)
    {
        $this->authorizeSeller($order);

        $order->load([
            'product:id,title,slug,thumbnail,type',
            'user:id,name,email,photo',
            'instructor:id,user_id',
            'instructor.user:id,name',
            'paymentHistory:id,payment_type,transaction_id,invoice',
        ]);

        return Inertia::render('Store/dashboard/orders/show', [
            'order' => $order,
            'nextStatuses' => array_map(fn (ProductOrderStatus $status) => $status->value, $order->status->allowedTransitions()),
        ]);
    }

    public function updateStatus(UpdateProductOrderStatusRequest $request, ProductOrder $order)
    {
        try {
            if ($request->boolean('mark_as_paid') && $order->payment_status === ProductPaymentStatus::UNPAID) {
                $this->orderService->markAsPaid($order);
            }

            $this->orderService->updateStatus($order, ProductOrderStatus::from($request->status));
        } catch (\InvalidArgumentException $e) {
            return back()->with('error', $e->getMessage());
        }

        return back()->with('success', 'Order updated successfully');
    }

    /**
     * @return array<string, int>
     */
    private function scopeToSeller(): array
    {
        if (isAdmin()) {
            return [];
        }

        // An instructor with no profile id must see nothing, not everything.
        return ['instructor_id' => Auth::user()->instructor_id ?? 0];
    }

    private function authorizeSeller(ProductOrder $order): void
    {
        $user = Auth::user();

        abort_unless(
            $user->role === 'admin' || ($user->role === 'instructor' && $user->instructor_id === $order->instructor_id),
            403,
        );
    }

    /**
     * Student purchase history.
     */
    public function purchases(Request $request)
    {
        $user = Auth::user();

        $orders = $this->orderService->getOrders([
            ...$request->all(),
            'paginate' => true,
            'user_id' => $user->id,
            'relations' => [
                'product:id,title,slug,thumbnail,type',
                'instructor:id,user_id',
                'instructor.user:id,name',
            ],
        ]);

        return Inertia::render('Store/dashboard/purchases/index', compact('orders'));
    }
}
