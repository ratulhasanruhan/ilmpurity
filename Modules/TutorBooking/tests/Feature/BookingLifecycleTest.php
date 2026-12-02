<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Events\BookingStatusChanged;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Notifications\BookingCancelledNotification;
use Modules\TutorBooking\Notifications\BookingConfirmedNotification;
use Modules\TutorBooking\Notifications\BookingRequestedNotification;
use Modules\TutorBooking\Services\BookingLifecycleService;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting();
    Notification::fake();

    $this->lifecycle = app(BookingLifecycleService::class);
    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);

    $this->held = fn (array $attributes = []) => Booking::factory()->held()->create(array_merge([
        'student_id' => $this->student->id,
        'profile_id' => $this->tutor->id,
        'approval_mode' => 'auto',
    ], $attributes));
});

describe('payment', function () {
    it('confirms a held booking in automatic mode', function () {
        $booking = $this->lifecycle->markPaid(($this->held)(), 'TXN-1', 250);

        expect($booking->status)->toBe(BookingStatus::Confirmed)
            ->and($booking->payment_transaction_id)->toBe('TXN-1')
            ->and($booking->tax_minor)->toBe(250)
            ->and($booking->paid_at)->not->toBeNull()
            ->and($booking->confirmed_at)->not->toBeNull()
            ->and($booking->hold_expires_at)->toBeNull();
    });

    it('asks the tutor to accept in manual mode', function () {
        $booking = $this->lifecycle->markPaid(($this->held)(['approval_mode' => 'manual']), 'TXN-2');

        expect($booking->status)->toBe(BookingStatus::PendingApproval)
            ->and($booking->respond_by->between(now()->addHours(23), now()->addHours(25)))->toBeTrue()
            ->and($booking->confirmed_at)->toBeNull();
    });

    it('is harmless when the gateway repeats the same callback', function () {
        $booking = ($this->held)();

        $this->lifecycle->markPaid($booking, 'TXN-3');
        $again = $this->lifecycle->markPaid($booking->fresh(), 'TXN-3');

        expect($again->status)->toBe(BookingStatus::Confirmed)
            ->and($again->events)->toHaveCount(1);
    });

    it('refuses a different payment for an already paid booking', function () {
        $booking = ($this->held)();
        $this->lifecycle->markPaid($booking, 'TXN-4');

        expect(fn () => $this->lifecycle->markPaid($booking->fresh(), 'TXN-OTHER'))->toThrow(BookingException::class);
    });

    it('still confirms a payment that arrives just after the hold ran out when the slot is free', function () {
        $booking = ($this->held)();
        $booking->update(['hold_expires_at' => now()->subMinute()]);

        expect($this->lifecycle->markPaid($booking->fresh(), 'TXN-LATE')->status)->toBe(BookingStatus::Confirmed);
    });

    it('cancels and fully refunds a late payment when somebody else took the slot', function () {
        $booking = ($this->held)();
        $booking->update(['hold_expires_at' => now()->subMinute()]);

        $rival = User::factory()->create(['role' => 'student']);
        Booking::factory()->create([
            'student_id' => $rival->id, 'profile_id' => $this->tutor->id,
            'starts_at' => $booking->starts_at, 'ends_at' => $booking->ends_at,
        ]);

        $result = $this->lifecycle->markPaid($booking->fresh(), 'TXN-TOO-LATE');

        expect($result->status)->toBe(BookingStatus::Cancelled)
            ->and($result->refund_percent)->toBe(100)
            ->and($result->payment_transaction_id)->toBe('TXN-TOO-LATE');

        Notification::assertSentTo($this->student, BookingCancelledNotification::class);
    });

    it('confirms a free booking without a payment step, but refuses to skip payment for a paid one', function () {
        $free = ($this->held)(['price_minor' => 0]);

        expect($this->lifecycle->confirmFree($free)->status)->toBe(BookingStatus::Confirmed)
            ->and(fn () => $this->lifecycle->confirmFree(($this->held)()))->toThrow(BookingException::class, 'has to be paid');
    });
});

describe('tutor decisions', function () {
    it('lets the tutor accept a request', function () {
        $booking = Booking::factory()->pendingApproval()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $accepted = $this->lifecycle->accept($booking, $this->tutor->user);

        expect($accepted->status)->toBe(BookingStatus::Confirmed)
            ->and($accepted->respond_by)->toBeNull()
            ->and($accepted->confirmed_at)->not->toBeNull();
    });

    it('refunds in full when the tutor declines', function () {
        $booking = Booking::factory()->pendingApproval()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $declined = $this->lifecycle->decline($booking, $this->tutor->user, 'Sorry, I am unwell');

        expect($declined->status)->toBe(BookingStatus::Cancelled)
            ->and($declined->cancelled_by)->toBe('tutor')
            ->and($declined->cancel_reason)->toBe('Sorry, I am unwell')
            ->and($declined->refund_percent)->toBe(100);
    });
});

describe('cancelling', function () {
    it('applies the refund tiers to a student cancelling a confirmed session', function (int $hoursAhead, int $percent) {
        $booking = Booking::factory()->startingAt(now()->addHours($hoursAhead))->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $cancelled = $this->lifecycle->cancel($booking, $this->student, 'student', 'Clash');

        expect($cancelled->status)->toBe(BookingStatus::Cancelled)->and($cancelled->refund_percent)->toBe($percent);
    })->with([[72, 100], [18, 50], [3, 0]]);

    it('refunds in full when the tutor cancels at the last minute', function () {
        $booking = Booking::factory()->startingAt(now()->addHour())->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        expect($this->lifecycle->cancel($booking, $this->tutor->user, 'tutor')->refund_percent)->toBe(100);
    });

    it('releases an unpaid hold without any refund', function () {
        $cancelled = $this->lifecycle->cancel(($this->held)(), $this->student, 'student');

        expect($cancelled->status)->toBe(BookingStatus::Cancelled)->and($cancelled->refund_percent)->toBeNull();
    });

    it('will not let a session that already started be cancelled by the student', function () {
        $booking = Booking::factory()->startingAt(now()->subMinutes(10))->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        expect(fn () => $this->lifecycle->cancel($booking, $this->student, 'student'))->toThrow(BookingException::class, 'already started');
    });

    it('lets an admin cancel a session that already started', function () {
        $admin = User::factory()->create(['role' => 'admin']);
        $booking = Booking::factory()->startingAt(now()->subMinutes(10))->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        expect($this->lifecycle->cancel($booking, $admin, 'admin')->status)->toBe(BookingStatus::Cancelled);
    });

    it('never moves out of a final status', function (BookingStatus $final) {
        $booking = Booking::factory()->status($final)->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        expect(fn () => $this->lifecycle->cancel($booking, $this->student, 'student'))->toThrow(BookingException::class);
    })->with([BookingStatus::Completed, BookingStatus::Cancelled]);
});

describe('time based moves', function () {
    it('expires an overdue hold and frees nothing that was not due', function () {
        $due = ($this->held)();
        $due->update(['hold_expires_at' => now()->subSecond()]);
        $notDue = ($this->held)(['starts_at' => now()->addDays(5), 'ends_at' => now()->addDays(5)->addHour()]);

        expect($this->lifecycle->expireHold($due)->status)->toBe(BookingStatus::Cancelled)
            ->and($this->lifecycle->expireHold($notDue)->status)->toBe(BookingStatus::Held);
    });

    it('does not touch a hold that was paid in the meantime', function () {
        $booking = ($this->held)();
        $this->lifecycle->markPaid($booking, 'TXN-RACE');
        $booking->update(['hold_expires_at' => now()->subHour()]);

        expect($this->lifecycle->expireHold($booking->fresh())->status)->toBe(BookingStatus::Confirmed);
    });

    it('cancels and refunds a request the tutor never answered', function () {
        $booking = Booking::factory()->pendingApproval()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);
        $booking->update(['respond_by' => now()->subMinute()]);

        $expired = $this->lifecycle->expireRequest($booking->fresh());

        expect($expired->status)->toBe(BookingStatus::Cancelled)
            ->and($expired->cancelled_by)->toBe('system')
            ->and($expired->refund_percent)->toBe(100);
    });
});

describe('audit trail and events', function () {
    it('records who did what, in order', function () {
        $booking = ($this->held)(['approval_mode' => 'manual']);
        $this->lifecycle->markPaid($booking, 'TXN-AUDIT');
        $this->lifecycle->accept($booking->fresh(), $this->tutor->user);

        $events = $booking->fresh()->events;

        expect($events->pluck('to_status')->map->value->all())->toBe(['pending_approval', 'confirmed'])
            ->and($events[1]->actor_id)->toBe($this->tutor->user_id)
            ->and($events[1]->actor_type)->toBe('tutor')
            ->and($events[1]->from_status)->toBe(BookingStatus::PendingApproval);
    });

    it('announces every status change once', function () {
        Event::fake([BookingStatusChanged::class]);

        $booking = ($this->held)();
        $this->lifecycle->markPaid($booking, 'TXN-EVENT');
        $this->lifecycle->cancel($booking->fresh(), $this->student, 'student');

        Event::assertDispatchedTimes(BookingStatusChanged::class, 2);
        Event::assertDispatched(BookingStatusChanged::class, fn ($event) => $event->to === BookingStatus::Cancelled && $event->actorType === 'student');
    });
});

describe('notifications', function () {
    it('tells the tutor about a new request and the student about the confirmation', function () {
        $manual = ($this->held)(['approval_mode' => 'manual']);
        $this->lifecycle->markPaid($manual, 'TXN-N1');

        Notification::assertSentTo($this->tutor->user, BookingRequestedNotification::class);

        $this->lifecycle->accept($manual->fresh(), $this->tutor->user);

        Notification::assertSentTo($this->student, BookingConfirmedNotification::class);
        Notification::assertNotSentTo($this->tutor->user, BookingConfirmedNotification::class);
    });

    it('tells both people when an automatic booking is confirmed', function () {
        $this->lifecycle->markPaid(($this->held)(), 'TXN-N2');

        Notification::assertSentTo($this->student, BookingConfirmedNotification::class);
        Notification::assertSentTo($this->tutor->user, BookingConfirmedNotification::class);
    });

    it('tells the other person about a cancellation, and nobody about a lapsed hold', function () {
        $booking = Booking::factory()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);
        $this->lifecycle->cancel($booking, $this->student, 'student');

        Notification::assertSentTo($this->tutor->user, BookingCancelledNotification::class);
        Notification::assertNotSentTo($this->student, BookingCancelledNotification::class);

        $hold = ($this->held)();
        $hold->update(['hold_expires_at' => now()->subSecond()]);
        $this->lifecycle->expireHold($hold->fresh());

        Notification::assertSentToTimes($this->tutor->user, BookingCancelledNotification::class, 1);
    });
});
