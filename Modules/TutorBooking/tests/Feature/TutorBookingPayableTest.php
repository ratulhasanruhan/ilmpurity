<?php

use App\Models\User;
use App\Support\Payments\PayableRegistry;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Notification;
use Modules\Billing\Models\PaymentHistory;
use Modules\Billing\Services\PaymentService;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Payments\TutorBookingPayable;
use Symfony\Component\HttpKernel\Exception\HttpException;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting(['selling_tax' => 10]);
    Notification::fake();

    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);
    $this->booking = Booking::factory()->held()->create([
        'student_id' => $this->student->id, 'profile_id' => $this->tutor->id,
        'price_minor' => 5000, 'list_price_minor' => 5000, 'approval_mode' => 'auto',
    ]);
    Auth::login($this->student);
    $this->payment = app(PaymentService::class);
});

it('registers itself with Billing', function () {
    expect(app(PayableRegistry::class)->has('tutor_booking'))->toBeTrue()
        ->and($this->payment->supportsItemType('tutor_booking'))->toBeTrue();
});

describe('checkout', function () {
    it('prices the booking with the site tax', function () {
        $checkout = $this->payment->getCheckoutItem('tutor_booking', $this->booking->uuid, null);

        expect($checkout['subtotal'])->toBe(50.0)
            ->and($checkout['taxAmount'])->toBe(5.0)
            ->and($checkout['finalPrice'])->toBe(55.0)
            ->and($checkout['item']->title)->toBe('Session with '.$this->tutor->user->name)
            ->and($checkout['item']->checkoutLabel)->toBe('Session');
    });

    it('describes the session on the checkout card', function () {
        $item = $this->payment->getCheckoutItem('tutor_booking', $this->booking->uuid, null)['item'];

        expect($item->short_description)->toContain('60 minutes')->toContain('UTC');
    });

    it('only serves the student’s own booking', function () {
        Auth::login(User::factory()->create(['role' => 'student']));

        expect(fn () => $this->payment->getCheckoutItem('tutor_booking', $this->booking->uuid, null))
            ->toThrow(HttpException::class);
    });

    it('refuses a booking that is no longer waiting for payment', function (callable $change) {
        $change($this->booking);

        try {
            $this->payment->getCheckoutItem('tutor_booking', $this->booking->uuid, null);
        } catch (HttpException $exception) {
            expect($exception->getStatusCode())->toBe(410);

            return;
        }

        $this->fail('Expected a 410 response.');
    })->with([
        'hold expired' => [fn (Booking $booking) => $booking->update(['hold_expires_at' => now()->subSecond()])],
        'already confirmed' => [fn (Booking $booking) => $booking->update(['status' => BookingStatus::Confirmed])],
        'cancelled' => [fn (Booking $booking) => $booking->update(['status' => BookingStatus::Cancelled])],
    ]);

    it('has no coupons yet', function () {
        expect($this->payment->validateExamCoupons('tutor_booking', $this->booking->uuid))->toBe([]);
    });
});

describe('payment through Billing', function () {
    it('confirms the booking and records the payment', function () {
        $this->payment->coursesBuy('stripe', 'tutor_booking', $this->booking->uuid, 'TXN-TB-1', 5.0, 55.0, null);

        $history = PaymentHistory::where('transaction_id', 'TXN-TB-1')->firstOrFail();
        $booking = $this->booking->fresh();

        expect($booking->status)->toBe(BookingStatus::Confirmed)
            ->and($booking->payment_transaction_id)->toBe('TXN-TB-1')
            ->and($booking->tax_minor)->toBe(500)
            ->and($booking->payment_history_id)->toBe($history->id)
            ->and($history->purchase_type)->toBe(Booking::class)
            ->and($history->purchase_id)->toBe($booking->id)
            ->and($history->user_id)->toBe($this->student->id)
            ->and((float) $history->amount)->toBe(55.0)
            ->and((float) $history->tax)->toBe(5.0)
            ->and($history->payment_type)->toBe('stripe');
    });

    it('sends the buyer to the booking page afterwards', function () {
        $this->payment->coursesBuy('stripe', 'tutor_booking', $this->booking->uuid, 'TXN-TB-2', 5.0, 55.0, null);

        expect(session('payable_return_url'))->toBe('/tutoring/bookings/'.$this->booking->uuid);
    });

    it('waits for the tutor when manual confirmation is on', function () {
        $this->booking->update(['approval_mode' => 'manual']);

        $this->payment->coursesBuy('stripe', 'tutor_booking', $this->booking->uuid, 'TXN-TB-3', 5.0, 55.0, null);

        expect($this->booking->fresh()->status)->toBe(BookingStatus::PendingApproval);
    });

    it('does not accept an offline payment, and records nothing', function () {
        expect(fn () => $this->payment->coursesBuy('offline', 'tutor_booking', $this->booking->uuid, 'OFFLINE-TB', 5.0, 55.0, null))
            ->toThrow(BookingException::class, 'Offline payment');

        expect(PaymentHistory::count())->toBe(0)
            ->and($this->booking->fresh()->status)->toBe(BookingStatus::Held);
    });

    it('will not confirm somebody else’s booking', function () {
        $stranger = User::factory()->create(['role' => 'student']);

        expect(fn () => $this->payment->coursesBuy('stripe', 'tutor_booking', $this->booking->uuid, 'TXN-TB-4', 5.0, 55.0, null, (string) $stranger->id))
            ->toThrow(ModelNotFoundException::class);

        expect(PaymentHistory::count())->toBe(0)->and($this->booking->fresh()->status)->toBe(BookingStatus::Held);
    });

    it('leaves nothing half done when the booking can no longer be confirmed', function () {
        $this->booking->update(['status' => BookingStatus::Cancelled]);

        expect(fn () => $this->payment->coursesBuy('stripe', 'tutor_booking', $this->booking->uuid, 'TXN-TB-5', 5.0, 55.0, null))
            ->toThrow(BookingException::class);

        expect(PaymentHistory::count())->toBe(0);
    });

    it('keeps the built-in item types untouched', function () {
        expect(app(TutorBookingPayable::class)->type())->toBe('tutor_booking')
            ->and($this->payment->supportsItemType('course'))->toBeTrue();
    });
});
