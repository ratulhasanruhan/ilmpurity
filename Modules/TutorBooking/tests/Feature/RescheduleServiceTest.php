<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\RescheduleStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\RescheduleRequest;
use Modules\TutorBooking\Notifications\RescheduleProposedNotification;
use Modules\TutorBooking\Notifications\RescheduleRespondedNotification;
use Modules\TutorBooking\Services\RescheduleService;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting();
    Notification::fake();

    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);
    $this->slot = nextWeekdaySlot(10);
    $this->booking = Booking::factory()->startingAt($this->slot)->create([
        'profile_id' => $this->tutor->id, 'student_id' => $this->student->id,
    ]);
    $this->reschedules = app(RescheduleService::class);
});

describe('proposing', function () {
    it('creates a pending proposal and tells the student', function () {
        $request = $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addHours(2), 'Dentist');

        expect($request->status)->toBe(RescheduleStatus::Pending)
            ->and($request->new_starts_at->equalTo($this->slot->addHours(2)))->toBeTrue()
            ->and($request->new_ends_at->equalTo($this->slot->addHours(3)))->toBeTrue()
            ->and($request->reason)->toBe('Dentist')
            ->and($request->expires_at->lessThanOrEqualTo($this->slot))->toBeTrue()
            ->and($request->expires_at->lessThanOrEqualTo(now()->addHours(48)->addSecond()))->toBeTrue();

        Notification::assertSentTo($this->student, RescheduleProposedNotification::class);
    });

    it('allows a time that overlaps the session being moved', function () {
        $request = $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addMinutes(30));

        expect($request->new_starts_at->equalTo($this->slot->addMinutes(30)))->toBeTrue();
    });

    it('refuses anything but an upcoming confirmed session', function () {
        $this->booking->update(['status' => BookingStatus::PendingApproval]);

        expect(fn () => $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addHours(2)))
            ->toThrow(BookingException::class, 'confirmed');

        $past = Booking::factory()->startingAt(now()->subHour())->create(['profile_id' => $this->tutor->id]);

        expect(fn () => $this->reschedules->propose($past, $this->tutor->user, $this->slot->addHours(2)))->toThrow(BookingException::class);
    });

    it('refuses a time outside the tutor’s hours or already taken', function () {
        expect(fn () => $this->reschedules->propose($this->booking, $this->tutor->user, nextWeekdaySlot(20)))
            ->toThrow(BookingException::class, 'not open');

        $other = Booking::factory()->startingAt($this->slot->addHours(3))->create(['profile_id' => $this->tutor->id]);

        expect(fn () => $this->reschedules->propose($this->booking, $this->tutor->user, $other->starts_at->toImmutable()))
            ->toThrow(BookingException::class);
    });

    it('refuses a time when the student is busy with another tutor', function () {
        Booking::factory()->startingAt($this->slot->addHours(4))->create(['student_id' => $this->student->id]);

        expect(fn () => $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addHours(4)))
            ->toThrow(BookingException::class, 'student already has');
    });

    it('replaces an earlier open proposal', function () {
        $first = $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addHours(2));
        $second = $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addHours(3));

        expect($first->fresh()->status)->toBe(RescheduleStatus::Expired)
            ->and($second->fresh()->status)->toBe(RescheduleStatus::Pending);
    });
});

describe('answering', function () {
    beforeEach(function () {
        $this->request = $this->reschedules->propose($this->booking, $this->tutor->user, $this->slot->addHours(2));
        Notification::fake();
    });

    it('moves the session when the student accepts', function () {
        $this->reschedules->respond($this->request, $this->student, true);

        $booking = $this->booking->fresh();

        expect($booking->starts_at->equalTo($this->slot->addHours(2)))->toBeTrue()
            ->and($booking->ends_at->equalTo($this->slot->addHours(3)))->toBeTrue()
            ->and($booking->status)->toBe(BookingStatus::Confirmed)
            ->and($this->request->fresh()->status)->toBe(RescheduleStatus::Accepted)
            ->and($booking->events->last()->reason)->toBe('rescheduled');

        Notification::assertSentTo($this->tutor->user, RescheduleRespondedNotification::class);
    });

    it('keeps the original time when the student declines', function () {
        $this->reschedules->respond($this->request, $this->student, false);

        expect($this->booking->fresh()->starts_at->equalTo($this->slot))->toBeTrue()
            ->and($this->request->fresh()->status)->toBe(RescheduleStatus::Declined);
    });

    it('re-checks the time when answering and leaves the proposal open if it was taken meanwhile', function () {
        Booking::factory()->startingAt($this->slot->addHours(2))->create(['profile_id' => $this->tutor->id]);

        expect(fn () => $this->reschedules->respond($this->request, $this->student, true))->toThrow(BookingException::class);

        expect($this->booking->fresh()->starts_at->equalTo($this->slot))->toBeTrue()
            ->and($this->request->fresh()->status)->toBe(RescheduleStatus::Pending);
    });

    it('cannot be answered twice or after it expired', function () {
        $this->reschedules->respond($this->request, $this->student, false);

        expect(fn () => $this->reschedules->respond($this->request->fresh(), $this->student, true))->toThrow(BookingException::class);

        $stale = RescheduleRequest::create([
            'booking_id' => $this->booking->id, 'proposed_by' => $this->tutor->user_id,
            'new_starts_at' => $this->slot->addHours(5), 'new_ends_at' => $this->slot->addHours(6),
            'expires_at' => now()->subMinute(),
        ]);

        expect(fn () => $this->reschedules->respond($stale, $this->student, true))->toThrow(BookingException::class);
    });

    it('marks stale proposals as expired', function () {
        RescheduleRequest::create([
            'booking_id' => $this->booking->id, 'proposed_by' => $this->tutor->user_id,
            'new_starts_at' => $this->slot->addHours(5), 'new_ends_at' => $this->slot->addHours(6),
            'expires_at' => now()->subMinute(),
        ]);

        expect($this->reschedules->expireStale())->toBe(1)->and($this->reschedules->expireStale())->toBe(0);
    });
});
