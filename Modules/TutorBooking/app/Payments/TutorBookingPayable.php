<?php

namespace Modules\TutorBooking\Payments;

use App\Contracts\Payable;
use App\Support\Payments\CheckoutItem;
use App\Support\Payments\PaymentContext;
use App\Support\Payments\PaymentOutcome;
use Illuminate\Support\Facades\Auth;
use Modules\Billing\Models\PaymentHistory;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\BookingLifecycleService;

/**
 * Lets a booking be paid through every Billing gateway.
 *
 * The checkout URL carries the booking's uuid as the item id. The gateway
 * shows the price from checkout(), and calls fulfil() once the money has
 * arrived, which confirms the booking.
 */
class TutorBookingPayable implements Payable
{
    public const TYPE = 'tutor_booking';

    public function __construct(private readonly BookingLifecycleService $lifecycle) {}

    public function type(): string
    {
        return self::TYPE;
    }

    public function checkout(string $itemId, ?string $couponCode, ?int $quantity = null): array
    {
        $booking = $this->payableBooking($itemId);

        $subtotal = (float) ($booking->price_minor / 100);
        $tax = round($subtotal * (float) (app('system')->fields['selling_tax'] ?? 0) / 100, 2);
        $tutor = $booking->profile->user;
        $isGroup = $booking->type === 'group' && $booking->groupSession !== null;

        return [
            'item' => new CheckoutItem(
                title: $isGroup ? 'Group session: '.$booking->groupSession->title : 'Session with '.$tutor->name,
                price: $subtotal,
                short_description: ($booking->subject?->name ? $booking->subject->name.' · ' : '')
                    .$booking->duration_min.' minutes · '.$booking->starts_at->utc()->format('D j M Y, H:i').' UTC',
                thumbnail: $tutor->photo,
                checkoutLabel: 'Session',
                id: $booking->uuid,
            ),
            'coupon' => null,
            'quantity' => 1,
            'originalPrice' => $subtotal,
            'regularDiscount' => 0.0,
            'subtotal' => $subtotal,
            'taxAmount' => $tax,
            'couponDiscount' => 0.0,
            'discountedPrice' => $subtotal,
            'deliveryFee' => 0.0,
            'finalPrice' => round($subtotal + $tax, 2),
        ];
    }

    public function coupons(string $itemId): iterable
    {
        return [];
    }

    public function fulfil(PaymentContext $context): PaymentOutcome
    {
        if ($context->isOffline()) {
            throw new BookingException('Offline payment is not available for tutor sessions. Please pay online.');
        }

        $booking = Booking::query()
            ->with(['profile.user'])
            ->where('uuid', $context->itemId)
            ->where('student_id', $context->userId)
            ->firstOrFail();

        $booking = $this->lifecycle->markPaid($booking, $context->transactionId, (int) round($context->taxAmount * 100));

        return new PaymentOutcome(
            purchaseType: Booking::class,
            purchaseId: $booking->id,
            contentName: 'Tutoring session with '.$booking->profile->user->name,
            returnUrl: route('tutoring.bookings.show', $booking->uuid, false),
            afterRecorded: fn (PaymentHistory $history) => $booking->update(['payment_history_id' => $history->id]),
        );
    }

    public function detailsUrl(object $item): string
    {
        return route('tutoring.bookings.index', [], false);
    }

    /**
     * The booking being paid: it must be the signed-in student's and still be held.
     */
    private function payableBooking(string $uuid): Booking
    {
        $booking = Booking::query()
            ->with(['profile.user', 'subject', 'groupSession'])
            ->where('uuid', $uuid)
            ->where('student_id', Auth::id())
            ->first();

        abort_if($booking === null, 404);

        if ($booking->status !== BookingStatus::Held || $booking->isHoldExpired()) {
            abort(410, 'This booking can no longer be paid. Please choose a time again.');
        }

        return $booking;
    }
}
