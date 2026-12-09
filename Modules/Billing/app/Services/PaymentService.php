<?php

namespace Modules\Billing\Services;

use App\Contracts\Payable;
use App\Enums\UserType;
use App\Jobs\SendGoogleAnalyticsEvent;
use App\Jobs\SendMetaCapiEvent;
use App\Models\Instructor;
use App\Models\User;
use App\Notifications\PurchaseConfirmationNotification;
use App\Services\GoogleAnalyticsService;
use App\Support\Payments\PayableRegistry;
use App\Support\Payments\PaymentContext;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Modules\Billing\Models\PaymentHistory;
use Modules\Course\Models\Course;
use Modules\Course\Models\CourseCoupon;
use Modules\Course\Services\CourseCouponService;
use Modules\Course\Services\CourseEnrollmentService;
use Modules\Course\Services\CourseService;
use Modules\Exam\Models\Exam;
use Modules\Exam\Models\ExamCoupon;
use Modules\Exam\Services\ExamCouponService;
use Modules\Exam\Services\ExamEnrollmentService;
use Modules\Exam\Services\ExamService;
use Modules\Store\Models\Product;
use Modules\Store\Models\ProductCoupon;
use Modules\Store\Services\ProductCouponService;
use Modules\Store\Services\ProductOrderService;
use Modules\Store\Services\ProductService;
use Modules\Store\Services\ProductShippingDraftService;

class PaymentService
{
    public function __construct(
        private ExamService $examService,
        private CourseService $courseService,
        private ProductService $productService,
        private CourseCouponService $courseCoupon,
        private CourseEnrollmentService $courseEnrollment,
        private ExamEnrollmentService $examEnrollment,
        private ExamCouponService $examCoupon,
        private ProductCouponService $productCoupon,
        private ProductOrderService $productOrderService,
        private ProductShippingDraftService $shippingDrafts,
        private GoogleAnalyticsService $googleAnalytics,
        private PayableRegistry $payables,
    ) {}

    /**
     * Whether checkout can sell this item type: a built-in one, or one a
     * module registered as payable.
     */
    public function supportsItemType(string $item_type): bool
    {
        return in_array($item_type, ['course', 'exam', 'product'], true) || $this->payables->has($item_type);
    }

    /**
     * Page to return to when a payment for a module-provided item is
     * abandoned or fails; null for the built-in item types.
     */
    public function payableDetailsUrl(string $item_type, object $item): ?string
    {
        return $this->payables->find($item_type)?->detailsUrl($item);
    }

    public function getCheckoutItem(string $item_type, string $item_id, ?string $coupon_code, ?int $quantity = null)
    {
        if ($payable = $this->payables->find($item_type)) {
            return $payable->checkout($item_id, $coupon_code, $quantity);
        }

        $item = null;
        $coupon = null;

        if ($item_type === 'course') {
            $item = $this->courseService->getCheckoutCourse($item_id);

            if ($coupon_code) {
                $coupon = $this->courseCoupon->getCourseValidCoupon($item_id, $coupon_code);
            }
        } elseif ($item_type === 'product') {
            $item = $this->productService->getCheckoutProduct($item_id);

            if ($coupon_code) {
                $coupon = $this->productCoupon->getProductValidCoupon($item_id, $coupon_code);
            }
        } else {
            $item = $this->examService->getCheckoutExam($item_id);

            if ($coupon_code) {
                $coupon = $this->examCoupon->getExamValidCoupon($item_id, $coupon_code);
            }
        }

        $quantity = $this->resolveQuantity($item, $quantity);

        $calculatedItemPrice = $this->calculateItemPrice($item, $coupon, $quantity);

        return [
            'item' => $item,
            'coupon' => $coupon,
            'quantity' => $quantity,
            ...$calculatedItemPrice,
        ];
    }

    /**
     * Quantity only applies to physical products. Gateways call
     * getCheckoutItem() without it, so fall back to the quantity captured
     * with the shipping details at checkout.
     */
    private function resolveQuantity(Exam|Course|Product $item, ?int $quantity): int
    {
        if (! $item instanceof Product || ! $item->isPhysical()) {
            return 1;
        }

        $quantity ??= Auth::id() ? $this->shippingDrafts->findFor(Auth::id(), $item->id)?->quantity : null;

        return max(1, (int) ($quantity ?? 1));
    }

    public function validateExamCoupons(string $item_type, string $item_id)
    {
        if ($payable = $this->payables->find($item_type)) {
            return $payable->coupons($item_id);
        }

        if ($item_type === 'exam') {
            return $this->examCoupon->getExamValidCoupons($item_id);
        }

        if ($item_type === 'product') {
            return $this->productCoupon->getProductValidCoupons($item_id);
        }

        return $this->courseCoupon->getCourseValidCoupons($item_id);
    }

    public function coursesBuy(
        string $paymentMethod,
        string $item_type,
        string $item_id,
        string $transactionId,
        float $taxAmount,
        float $totalPrice,
        ?string $couponCode,
        ?string $user_id = null
    ) {
        $user_id = $user_id ?? Auth::user()->id;

        if ($payable = $this->payables->find($item_type)) {
            $this->fulfilPayable($payable, $paymentMethod, $item_id, $transactionId, $taxAmount, $totalPrice, $couponCode, $user_id);

            return;
        }

        $invoice_no = random_int(10000000, 99999999);
        $instructorRevenue = app('system')->fields['instructor_revenue'];

        // Initialize variables to avoid undefined errors
        $instructor = null;
        $historyData = [];
        $contentName = null;

        // Handle course purchase
        if ($item_type === 'course') {
            $course = Course::findOrFail($item_id);
            $instructor = Instructor::with('user')
                ->where('id', $course->instructor_id)
                ->first();

            $historyData = [
                'purchase_type' => Course::class,
                'purchase_id' => $course->id,
            ];
            $contentName = $course->title;

            if ($paymentMethod !== 'offline') {
                $this->courseEnrollment->createCourseEnroll([
                    'user_id' => $user_id,
                    'course_id' => $course->id,
                    'enrollment_type' => 'paid',
                ]);
            }

            // $this->cartService->clearCart($user_id);
        }

        // Handle exam purchase
        if ($item_type === 'exam') {
            $exam = Exam::findOrFail($item_id);
            $instructor = Instructor::with('user')
                ->where('id', $exam->instructor_id)
                ->first();

            $historyData = [
                'purchase_type' => Exam::class,
                'purchase_id' => $exam->id,
            ];
            $contentName = $exam->title;

            if ($paymentMethod !== 'offline') {
                $this->examEnrollment->createExamEnroll([
                    'user_id' => $user_id,
                    'exam_id' => $exam->id,
                    'enrollment_type' => 'paid',
                ]);
            }
        }

        // Handle product purchase
        $deliveryFee = 0.0;
        $physicalOrder = null;

        if ($item_type === 'product') {
            $product = Product::findOrFail($item_id);
            $instructor = Instructor::with('user')
                ->where('id', $product->instructor_id)
                ->first();

            $historyData = [
                'purchase_type' => Product::class,
                'purchase_id' => $product->id,
            ];
            $contentName = $product->title;

            if ($product->isPhysical()) {
                $deliveryFee = round((float) ($product->delivery_fee ?? 0), 2);
                $draft = $this->shippingDrafts->pull((int) $user_id, $product->id);
                $quantity = max(1, (int) ($draft?->quantity ?? 1));
                $unitPrice = round((float) ($product->discount ? $product->discount_price : $product->price), 2);
                $grossSubtotal = round($unitPrice * $quantity, 2);

                $physicalOrder = $this->productOrderService->createPhysicalOrder(
                    $product,
                    (int) $user_id,
                    $quantity,
                    [
                        'unit_price' => $unitPrice,
                        'subtotal' => $grossSubtotal,
                        'discount' => max(0, round($grossSubtotal + $deliveryFee + $taxAmount - $totalPrice, 2)),
                        'tax' => $taxAmount,
                        'delivery_fee' => $deliveryFee,
                        'total' => $totalPrice,
                        'coupon_code' => $couponCode,
                    ],
                    $draft,
                    unpaid: $paymentMethod === 'offline',
                );
            } elseif ($paymentMethod !== 'offline') {
                $this->productOrderService->createOrder([
                    'user_id' => $user_id,
                    'product_id' => $product->id,
                    'instructor_id' => $product->instructor_id,
                    'quantity' => 1,
                    'unit_price' => $product->price ?? 0,
                    'subtotal' => round($totalPrice - $taxAmount, 2),
                    'discount' => 0,
                    'tax' => $taxAmount,
                    'total' => $totalPrice,
                    'coupon_code' => $couponCode,
                ]);

                if (! $product->unlimited_inventory && $product->inventory !== null) {
                    $product->decrement('inventory');
                }
            }
        }

        // Calculate revenue split
        if ($instructor->user->role == UserType::ADMIN->value) {
            $historyData['admin_revenue'] = $totalPrice;
        } else {
            // The seller keeps the whole delivery fee; commission applies to the rest.
            $commissionBase = $totalPrice - $deliveryFee;
            $instructorRevenueAmount = $commissionBase * ($instructorRevenue / 100);
            $historyData['instructor_revenue'] = $instructorRevenueAmount - $taxAmount + $deliveryFee;
            $historyData['admin_revenue'] = ($commissionBase - $instructorRevenueAmount) + $taxAmount;
        }

        // Create payment history
        $paymentHistory = PaymentHistory::create([
            'user_id' => $user_id,
            'amount' => $totalPrice,
            'tax' => $taxAmount,
            'payment_type' => $paymentMethod,
            'coupon' => $couponCode,
            'transaction_id' => $transactionId,
            'invoice' => $invoice_no,
            ...$historyData,
        ]);

        if ($physicalOrder) {
            $physicalOrder->update(['payment_history_id' => $paymentHistory->id]);
            $this->productOrderService->notifySellerOfNewOrder($physicalOrder);
        }

        $this->notifyBuyerOfPurchase((string) $user_id, $paymentHistory, $contentName, $totalPrice, $paymentMethod, $transactionId);

        $this->trackPurchase($user_id, $transactionId, $item_type, $totalPrice, $contentName);
    }

    /**
     * Record a payment for an item a module registered as payable.
     *
     * The payable owns fulfilment and the revenue split; Billing only writes
     * the payment history row and remembers where to send the buyer.
     */
    private function fulfilPayable(
        Payable $payable,
        string $paymentMethod,
        string $item_id,
        string $transactionId,
        float $taxAmount,
        float $totalPrice,
        ?string $couponCode,
        int|string $user_id,
    ): void {
        // Fulfilling and recording happen together, so a failure between the
        // two cannot leave a paid item without a payment history row.
        [$outcome, $paymentHistory] = DB::transaction(function () use ($payable, $paymentMethod, $item_id, $transactionId, $taxAmount, $totalPrice, $couponCode, $user_id) {
            $outcome = $payable->fulfil(new PaymentContext(
                itemId: $item_id,
                userId: $user_id,
                paymentMethod: $paymentMethod,
                transactionId: $transactionId,
                taxAmount: $taxAmount,
                totalPrice: $totalPrice,
                couponCode: $couponCode,
            ));

            $paymentHistory = PaymentHistory::create([
                'user_id' => $user_id,
                'amount' => $totalPrice,
                'tax' => $taxAmount,
                'payment_type' => $paymentMethod,
                'coupon' => $couponCode,
                'transaction_id' => $transactionId,
                'invoice' => random_int(10000000, 99999999),
                'purchase_type' => $outcome->purchaseType,
                'purchase_id' => $outcome->purchaseId,
                ...$outcome->historyData,
            ]);

            if ($outcome->afterRecorded) {
                ($outcome->afterRecorded)($paymentHistory);
            }

            return [$outcome, $paymentHistory];
        });

        if ($outcome->returnUrl) {
            session()->put('payable_return_url', $outcome->returnUrl);
        }

        $this->notifyBuyerOfPurchase((string) $user_id, $paymentHistory, $outcome->contentName, $totalPrice, $paymentMethod, $transactionId);

        $this->trackPurchase((string) $user_id, $transactionId, $payable->type(), $totalPrice, $outcome->contentName);
    }

    /**
     * Emails the buyer a receipt for a completed payment. Never throws —
     * a broken mailbox must not fail a purchase that already settled.
     */
    private function notifyBuyerOfPurchase(
        string $user_id,
        PaymentHistory $paymentHistory,
        ?string $contentName,
        float $totalPrice,
        string $paymentMethod,
        string $transactionId,
    ): void {
        $buyer = User::find($user_id);

        if (! $buyer) {
            return;
        }

        rescue(fn () => $buyer->notify(new PurchaseConfirmationNotification(
            itemName: $contentName ?? 'Your purchase',
            invoice: (string) $paymentHistory->invoice,
            transactionId: $transactionId,
            amount: $totalPrice,
            paymentMethod: $paymentMethod,
        )));
    }

    /**
     * Fire the Meta Pixel/CAPI "Purchase" event: flashes the event to the
     * browser pixel and dispatches the server-side Conversions API job
     * with the same event_id so Meta de-duplicates the two.
     */
    private function trackPurchase(string $user_id, string $transactionId, string $item_type, float $totalPrice, ?string $contentName): void
    {
        $buyer = User::find($user_id);

        if (! $buyer) {
            return;
        }

        $eventId = 'purchase_'.$transactionId;
        $currency = app('system')->fields['selling_currency'] ?? 'USD';
        $request = request();

        session()->flash('metaPixelEvent', [
            'event' => 'Purchase',
            'event_id' => $eventId,
            'value' => $totalPrice,
            'currency' => $currency,
            'content_name' => $contentName,
        ]);

        SendMetaCapiEvent::dispatch(
            'Purchase',
            $eventId,
            [
                'email' => $buyer->email,
                'external_id' => (string) $buyer->id,
                'ip' => $request?->ip(),
                'user_agent' => $request?->userAgent(),
                'fbc' => $request?->cookie('_fbc'),
                'fbp' => $request?->cookie('_fbp'),
            ],
            array_filter([
                'value' => $totalPrice,
                'currency' => $currency,
                'content_type' => 'product',
                'content_name' => $contentName,
                'content_category' => $item_type,
            ]),
            $request?->headers->get('referer'),
        );

        $this->trackGooglePurchase($buyer, $transactionId, $item_type, $totalPrice, $currency, $contentName, $request);
    }

    /**
     * Fire the Google Analytics "purchase" event. GA4 dedups purchase by
     * transaction_id when the browser and Measurement Protocol both send
     * it, but that isn't guaranteed for web streams — so when MP is
     * enabled we send it server-side only and skip the browser fallback.
     */
    private function trackGooglePurchase(
        User $buyer,
        string $transactionId,
        string $item_type,
        float $totalPrice,
        string $currency,
        ?string $contentName,
        ?Request $request,
    ): void {
        if ($this->googleAnalytics->isMpEnabled()) {
            SendGoogleAnalyticsEvent::dispatch(
                'purchase',
                $this->googleAnalytics->extractClientIdFromCookie($request?->cookie('_ga')),
                (string) $buyer->id,
                array_filter([
                    'transaction_id' => $transactionId,
                    'value' => $totalPrice,
                    'currency' => $currency,
                    'content_name' => $contentName,
                    'item_category' => $item_type,
                ]),
            );

            return;
        }

        if ($this->googleAnalytics->isAnalyticsEnabled()) {
            session()->flash('googleAnalyticsEvent', [
                'event' => 'purchase',
                'transaction_id' => $transactionId,
                'value' => $totalPrice,
                'currency' => $currency,
                'content_name' => $contentName,
            ]);
        }
    }

    public function calculateItemPrice(Exam|Course|Product $item, ExamCoupon|CourseCoupon|ProductCoupon|null $coupon, int $quantity = 1): array
    {
        $quantity = max(1, $quantity);
        $originalPrice = round($item->price * $quantity, 2);
        $regularDiscount = round(($item->discount ? ($item->price - $item->discount_price) : 0) * $quantity, 2);
        $subtotal = round(($item->discount ? $item->discount_price : $item->price) * $quantity, 2);
        $sellingTax = app('system')->fields['selling_tax'];

        // Calculate coupon discount based on discount type
        $couponDiscount = 0;
        if ($coupon) {
            if ($coupon->discount_type === 'percentage') {
                // Calculate percentage discount from subtotal
                $couponDiscount = round(($subtotal * $coupon->discount) / 100, 2);
            } else {
                // Fixed discount amount
                $couponDiscount = round($coupon->discount, 2);
            }
        }

        // Delivery is a flat fee per order and is not taxed.
        $deliveryFee = $item instanceof Product && $item->isPhysical()
            ? round((float) ($item->delivery_fee ?? 0), 2)
            : 0.0;

        $discountedPrice = round($subtotal - $couponDiscount, 2);
        $taxAmount = round(($discountedPrice * $sellingTax) / 100, 2);
        $finalPrice = round($discountedPrice + $taxAmount + $deliveryFee, 2);

        return [
            'originalPrice' => $originalPrice,
            'regularDiscount' => $regularDiscount,
            'subtotal' => $subtotal,
            'taxAmount' => $taxAmount,
            'couponDiscount' => $couponDiscount,
            'discountedPrice' => $discountedPrice,
            'deliveryFee' => $deliveryFee,
            'finalPrice' => $finalPrice,
        ];
    }

    /**
     * Convert currency using external API (Optional upgrade)
     * Uncomment the API call in convertCurrency() to use this
     *
     * @param  float  $amount
     * @param  string  $fromCurrency
     * @param  string  $toCurrency
     * @return float|null
     */
    private function convertCurrencyWithAPI($amount, $fromCurrency, $toCurrency)
    {
        try {
            // Using free ExchangeRate-API (no API key required)
            $response = Http::timeout(5)->get("https://api.exchangerate-api.com/v4/latest/{$fromCurrency}");

            if ($response->successful()) {
                $data = $response->json();
                $rate = $data['rates'][$toCurrency] ?? null;

                if ($rate) {
                    return round($amount * $rate, 2);
                }
            }
        } catch (\Exception $e) {
            // API failed, fall back to fixed rates
        }

        return null;
    }
}
