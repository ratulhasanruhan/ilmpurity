<?php

use App\Contracts\EarningsSource;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\LedgerEntry;
use Modules\TutorBooking\Services\BookingLifecycleService;
use Modules\TutorBooking\Services\LedgerService;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Tick\ReleaseEscrowTask;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting();
    Notification::fake();

    // 20% commission, 3 day escrow unless a test changes it.
    app(TutoringSettings::class)->update(['money' => ['commission_percent' => 20.0]]);

    $this->lifecycle = app(BookingLifecycleService::class);
    $this->ledger = app(LedgerService::class);
    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);

    $this->paid = function (array $attributes = []) {
        $booking = Booking::factory()->held()->create(array_merge([
            'student_id' => $this->student->id,
            'profile_id' => $this->tutor->id,
            'price_minor' => 10000,
            'list_price_minor' => 10000,
        ], $attributes));

        return $this->lifecycle->markPaid($booking, 'TXN-'.$booking->id, 500);
    };

    $this->sum = fn (string $account, ?int $userId = null) => (int) LedgerEntry::where('account', $account)
        ->when($userId, fn ($query) => $query->where('user_id', $userId))->sum('amount_minor');
});

it('puts a payment in escrow and sets the tax aside', function () {
    $booking = ($this->paid)();

    expect(($this->sum)(LedgerEntry::GATEWAY))->toBe(-10500)
        ->and(($this->sum)(LedgerEntry::ESCROW))->toBe(10000)
        ->and(($this->sum)(LedgerEntry::TAX))->toBe(500)
        ->and($this->ledger->balanceOf($booking))->toBe(0);
});

it('records nothing for a free booking', function () {
    $booking = Booking::factory()->held()->create([
        'student_id' => $this->student->id, 'profile_id' => $this->tutor->id, 'price_minor' => 0, 'list_price_minor' => 5000,
    ]);

    $this->lifecycle->confirmFree($booking);
    $this->lifecycle->cancel($booking->fresh(), $this->student, 'student');

    expect(LedgerEntry::count())->toBe(0);
});

it('keeps the money in escrow until the buffer has passed, then pays tutor and platform', function () {
    $booking = ($this->paid)();

    $this->lifecycle->complete($booking);
    expect(($this->sum)(LedgerEntry::TUTOR))->toBe(0)
        ->and($booking->fresh()->release_at->isFuture())->toBeTrue();

    $this->travel(4)->days();
    expect(app(ReleaseEscrowTask::class)->run(now()->toImmutable()))->toBe(1);

    $booking->refresh();

    expect(($this->sum)(LedgerEntry::TUTOR, $this->tutor->user_id))->toBe(8000)
        ->and(($this->sum)(LedgerEntry::COMMISSION))->toBe(2000)
        ->and(($this->sum)(LedgerEntry::ESCROW))->toBe(0)
        ->and($booking->commission_minor)->toBe(2000)
        ->and($booking->tutor_net_minor)->toBe(8000)
        ->and($this->ledger->balanceOf($booking))->toBe(0);
});

it('releases at once when there is no buffer, and only once', function () {
    app(TutoringSettings::class)->update(['money' => ['commission_percent' => 20.0, 'escrow_buffer_days' => 0]]);
    $booking = ($this->paid)();

    $this->lifecycle->complete($booking);
    $this->ledger->release($booking->fresh());
    $this->ledger->release($booking->fresh());

    expect(($this->sum)(LedgerEntry::TUTOR))->toBe(8000)
        ->and(LedgerEntry::where('type', 'release')->count())->toBe(3);
});

it('exposes released earnings to the payout system', function () {
    app(TutoringSettings::class)->update(['money' => ['commission_percent' => 20.0, 'escrow_buffer_days' => 0]]);
    $this->lifecycle->complete(($this->paid)());

    $sources = collect(app()->tagged(EarningsSource::class));

    expect($sources->sum(fn (EarningsSource $source) => $source->releasedEarnings($this->tutor->user)))->toBe(80.0)
        ->and($sources->sum(fn (EarningsSource $source) => $source->releasedEarnings($this->student)))->toBe(0.0);
});

describe('cancellation', function () {
    it('credits the student in full, tax included, when the tutor cancels', function () {
        $booking = ($this->paid)();

        $this->lifecycle->cancel($booking, $this->tutor->user, 'tutor', 'Ill');

        expect($this->ledger->creditMinor($this->student->id))->toBe(10500)
            ->and(($this->sum)(LedgerEntry::ESCROW))->toBe(0)
            ->and(($this->sum)(LedgerEntry::TAX))->toBe(0)
            ->and(($this->sum)(LedgerEntry::TUTOR))->toBe(0)
            ->and($this->ledger->balanceOf($booking))->toBe(0);
    });

    it('splits a late student cancellation between credit and the tutor', function () {
        $booking = ($this->paid)(['starts_at' => now()->addHours(15), 'ends_at' => now()->addHours(16)]);

        $this->lifecycle->cancel($booking, $this->student, 'student');

        // 50% back (5000 + 250 tax); the other 5000 is released: 4000 tutor, 1000 platform.
        expect($this->ledger->creditMinor($this->student->id))->toBe(5250)
            ->and(($this->sum)(LedgerEntry::TUTOR))->toBe(4000)
            ->and(($this->sum)(LedgerEntry::COMMISSION))->toBe(1000)
            ->and($this->ledger->balanceOf($booking))->toBe(0);
    });

    it('pays the tutor in full for a very late student cancellation', function () {
        $booking = ($this->paid)(['starts_at' => now()->addHours(2), 'ends_at' => now()->addHours(3)]);

        $this->lifecycle->cancel($booking, $this->student, 'student');

        expect($this->ledger->creditMinor($this->student->id))->toBe(0)
            ->and(($this->sum)(LedgerEntry::TUTOR))->toBe(8000);
    });

    it('refunds a tutor no-show in full', function () {
        $booking = ($this->paid)(['starts_at' => now()->subHours(2), 'ends_at' => now()->subHour()]);

        $this->lifecycle->markTutorNoShow($booking);

        expect($this->ledger->creditMinor($this->student->id))->toBe(10500);
    });

    it('does not post a booking twice', function () {
        $booking = ($this->paid)();
        $this->lifecycle->cancel($booking, $this->tutor->user, 'tutor');

        $this->ledger->recordCancellation($booking->fresh(), 100);
        $this->ledger->recordPayment($booking->fresh());

        expect(LedgerEntry::where('booking_id', $booking->id)->count())->toBe(3 + 3);
    });

    it('credits a payment that arrived after the slot was taken', function () {
        $held = Booking::factory()->held()->create([
            'student_id' => $this->student->id, 'profile_id' => $this->tutor->id,
            'price_minor' => 10000, 'hold_expires_at' => now()->subMinute(),
            'starts_at' => now()->addDays(3), 'ends_at' => now()->addDays(3)->addHour(),
        ]);
        Booking::factory()->create([
            'profile_id' => $this->tutor->id, 'starts_at' => $held->starts_at, 'ends_at' => $held->ends_at,
        ]);

        $this->lifecycle->markPaid($held, 'LATE-1', 0);

        expect($this->ledger->creditMinor($this->student->id))->toBe(10000)
            ->and($this->ledger->balanceOf($held))->toBe(0);
    });
});

it('never lets a ledger line be changed or removed', function () {
    ($this->paid)();
    $entry = LedgerEntry::firstOrFail();

    expect(fn () => $entry->update(['amount_minor' => 1]))->toThrow(LogicException::class)
        ->and(fn () => $entry->delete())->toThrow(LogicException::class);
});

it('balances every booking and the whole book after a mixed run', function () {
    app(TutoringSettings::class)->update(['money' => ['commission_percent' => 20.0, 'escrow_buffer_days' => 0]]);

    $this->lifecycle->complete(($this->paid)());
    $this->lifecycle->cancel(($this->paid)(), $this->tutor->user, 'tutor');
    $this->lifecycle->cancel(($this->paid)(['starts_at' => now()->addHours(14), 'ends_at' => now()->addHours(15)]), $this->student, 'student');
    ($this->paid)();

    Booking::all()->each(fn (Booking $booking) => expect($this->ledger->balanceOf($booking))->toBe(0));
    expect((int) LedgerEntry::sum('amount_minor'))->toBe(0);
});

describe('paying with credit', function () {
    beforeEach(function () {
        // 5% tax, so the credit has to cover price and tax.
        seedRenderableSystem(['selling_tax' => 5]);

        $this->earnCredit = function (int $minor) {
            LedgerEntry::create(['account' => LedgerEntry::CREDIT, 'type' => 'refund', 'amount_minor' => $minor, 'currency' => 'USD', 'user_id' => $this->student->id]);
            LedgerEntry::create(['account' => LedgerEntry::ESCROW, 'type' => 'refund', 'amount_minor' => -$minor, 'currency' => 'USD']);
        };

        $this->held = fn () => Booking::factory()->held()->create([
            'student_id' => $this->student->id, 'profile_id' => $this->tutor->id, 'price_minor' => 10000, 'list_price_minor' => 10000,
        ]);
    });

    it('confirms the booking and spends the credit', function () {
        ($this->earnCredit)(12000);
        $booking = ($this->held)();

        $paid = $this->lifecycle->markPaidWithCredit($booking, $this->student);

        expect($paid->status)->toBe(BookingStatus::Confirmed)
            ->and($paid->tax_minor)->toBe(500)
            ->and($this->ledger->creditMinor($this->student->id))->toBe(12000 - 10500)
            ->and(($this->sum)(LedgerEntry::GATEWAY))->toBe(0)
            ->and(($this->sum)(LedgerEntry::ESCROW))->toBe(10000 - 12000);
    });

    it('refuses when the credit does not cover price and tax', function () {
        ($this->earnCredit)(10200);

        $this->lifecycle->markPaidWithCredit(($this->held)(), $this->student);
    })->throws(BookingException::class, 'does not cover');

    it('cannot be used twice on the same booking', function () {
        ($this->earnCredit)(30000);
        $booking = ($this->held)();

        $this->lifecycle->markPaidWithCredit($booking, $this->student);
        $this->lifecycle->markPaidWithCredit($booking->fresh(), $this->student);
    })->throws(BookingException::class, 'no longer');

    it('works over HTTP', function () {
        ($this->earnCredit)(20000);
        $booking = ($this->held)();

        $this->actingAs($this->student)->post(route('tutoring.checkout.credit', $booking))
            ->assertRedirect(route('tutoring.bookings.show', $booking));

        expect($booking->fresh()->status)->toBe(BookingStatus::Confirmed);
    });
});

it('shows a tutor their released and waiting earnings', function () {
    seedRenderableSystem();
    app(TutoringSettings::class)->update(['money' => ['commission_percent' => 20.0]]);

    $done = ($this->paid)();
    $this->lifecycle->complete($done);

    $this->actingAs($this->tutor->user)->get(route('tutoring.tutor.earnings.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('TutorBooking/tutor/earnings', false)
            ->where('released', 0)
            ->has('waiting', 1)
            ->where('waiting.0.amount', 80)
        );

    $this->actingAs($this->student)->get(route('tutoring.tutor.earnings.index'))->assertRedirect();
});

describe('clawback and reconciliation', function () {
    beforeEach(function () {
        app(TutoringSettings::class)->update(['money' => ['commission_percent' => 20.0, 'escrow_buffer_days' => 0]]);
        $this->admin = User::factory()->create(['role' => 'admin']);
    });

    it('takes back a released payment, tax included, and may leave the tutor negative', function () {
        $booking = ($this->paid)();
        $this->lifecycle->complete($booking);

        $this->ledger->clawback($booking->fresh(), $this->admin, 'Session was not delivered');

        expect($this->ledger->creditMinor($this->student->id))->toBe(10500)
            ->and($this->ledger->releasedEarningsMinor($this->tutor->user_id))->toBe(0)
            ->and(($this->sum)(LedgerEntry::COMMISSION))->toBe(0)
            ->and($this->ledger->balanceOf($booking))->toBe(0);
    });

    it('charges the tutor back below zero when they were already paid out', function () {
        $first = ($this->paid)();
        $this->lifecycle->complete($first);

        $this->ledger->clawback($first->fresh(), $this->admin, 'Dispute');
        $second = ($this->paid)();
        $this->lifecycle->complete($second);

        // Earned 80, charged back 80, earned 80 again.
        expect($this->ledger->releasedEarningsMinor($this->tutor->user_id))->toBe(8000);
    });

    it('refuses a second clawback, or one before release', function () {
        $booking = ($this->paid)();

        expect(fn () => $this->ledger->clawback($booking, $this->admin, 'x'))->toThrow(BookingException::class, 'Nothing has been released');

        $this->lifecycle->complete($booking);
        $this->ledger->clawback($booking->fresh(), $this->admin, 'first');

        expect(fn () => $this->ledger->clawback($booking->fresh(), $this->admin, 'second'))->toThrow(BookingException::class, 'already');
    });

    it('is reachable only by an admin and needs a reason', function () {
        seedRenderableSystem();
        $booking = ($this->paid)();
        $this->lifecycle->complete($booking);

        $this->actingAs($this->tutor->user)->post(route('tutoring.admin.finance.clawback', $booking), ['reason' => 'Because'])->assertRedirect();
        expect(LedgerEntry::where('type', 'clawback')->count())->toBe(0);

        $this->actingAs($this->admin)->post(route('tutoring.admin.finance.clawback', $booking), [])->assertSessionHasErrors('reason');
        $this->actingAs($this->admin)->post(route('tutoring.admin.finance.clawback', $booking), ['reason' => 'Refund agreed'])->assertRedirect();

        expect(LedgerEntry::where('type', 'clawback')->count())->toBeGreaterThan(0);
    });

    it('shows the books and reports whether they balance', function () {
        seedRenderableSystem();
        $this->lifecycle->complete(($this->paid)());

        $this->actingAs($this->admin)->get(route('tutoring.admin.finance.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('TutorBooking/admin/finance', false)
                ->where('balanced', true)->where('unbalancedCount', 0)->has('bookings.data', 1));

        $this->artisan('tutoring:reconcile')->assertSuccessful();
    });

    it('notices a broken book', function () {
        $booking = ($this->paid)();
        LedgerEntry::create(['account' => LedgerEntry::CREDIT, 'type' => 'refund', 'amount_minor' => 5, 'currency' => 'USD', 'booking_id' => $booking->id]);

        expect($this->ledger->unbalancedBookings())->toBe([$booking->id => 5]);
        $this->artisan('tutoring:reconcile')->assertFailed();
    });
});

it('keeps the books balanced through random sequences of events', function (int $seed) {
    mt_srand($seed);
    app(TutoringSettings::class)->update(['money' => ['commission_percent' => 17.5, 'escrow_buffer_days' => 0]]);
    $admin = User::factory()->create(['role' => 'admin']);
    $log = [];

    for ($i = 0; $i < 12; $i++) {
        $hours = [2, 8, 14, 30][mt_rand(0, 3)];
        $price = mt_rand(1, 400) * 25;
        $booking = ($this->paid)([
            'price_minor' => $price, 'list_price_minor' => $price,
            'starts_at' => now()->addHours($hours), 'ends_at' => now()->addHours($hours + 1),
        ]);
        $action = ['complete', 'tutor_cancel', 'student_cancel', 'complete_clawback', 'none'][mt_rand(0, 4)];
        $log[] = "{$action} price={$price} hours={$hours}";

        match ($action) {
            'complete' => $this->lifecycle->complete($booking),
            'tutor_cancel' => $this->lifecycle->cancel($booking, $this->tutor->user, 'tutor'),
            'student_cancel' => $this->lifecycle->cancel($booking, $this->student, 'student'),
            'complete_clawback' => (function () use ($booking, $admin) {
                $this->lifecycle->complete($booking);
                $this->ledger->clawback($booking->fresh(), $admin, 'random');
            })(),
            default => null,
        };
    }

    expect($this->ledger->unbalancedBookings())->toBe([], implode(' | ', $log))
        ->and(array_sum($this->ledger->accountTotals()))->toBe(0, implode(' | ', $log))
        ->and(($this->sum)(LedgerEntry::ESCROW) >= 0)->toBeTrue();
})->with([1, 2, 3, 4, 5, 6, 7, 8]);
