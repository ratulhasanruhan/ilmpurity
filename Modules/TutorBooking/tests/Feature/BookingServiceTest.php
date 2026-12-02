<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\BookingService;
use Modules\TutorBooking\Services\TutoringSettings;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting(['selling_currency' => 'USD']);

    $this->student = User::factory()->create(['role' => 'student']);
    $this->tutor = bookableTutor();
    $this->subject = $this->tutor->subjects->first();
    $this->slot = nextWeekdaySlot(10);
    $this->bookings = app(BookingService::class);
});

it('reserves the slot as a held booking with a price and a hold time', function () {
    $booking = $this->bookings->start($this->student, $this->tutor, $this->slot, 60, $this->subject->id, 'Chapter 3 please');

    expect($booking->status)->toBe(BookingStatus::Held)
        ->and($booking->uuid)->toBeString()->not->toBeEmpty()
        ->and($booking->starts_at->equalTo($this->slot))->toBeTrue()
        ->and($booking->ends_at->equalTo($this->slot->addHour()))->toBeTrue()
        ->and($booking->duration_min)->toBe(60)
        ->and($booking->list_price_minor)->toBe(6000)
        ->and($booking->price_minor)->toBe(6000)
        ->and($booking->currency)->toBe('USD')
        ->and($booking->subject_id)->toBe($this->subject->id)
        ->and($booking->student_notes)->toBe('Chapter 3 please')
        ->and($booking->approval_mode)->toBe('auto')
        ->and($booking->hold_expires_at->between(now()->addMinutes(9), now()->addMinutes(11)))->toBeTrue()
        ->and($booking->events)->toHaveCount(1)
        ->and($booking->events[0]->to_status)->toBe(BookingStatus::Held);
});

it('picks the only subject automatically', function () {
    $booking = $this->bookings->start($this->student, $this->tutor, $this->slot, 60);

    expect($booking->subject_id)->toBe($this->subject->id);
});

it('snapshots the confirmation mode, preferring the tutor’s own setting', function () {
    $this->tutor->update(['booking_mode' => 'manual']);

    expect($this->bookings->start($this->student, $this->tutor, $this->slot, 60)->approval_mode)->toBe('manual');
});

it('returns the same hold when the student continues twice', function () {
    $first = $this->bookings->start($this->student, $this->tutor, $this->slot, 60);
    $second = $this->bookings->start($this->student, $this->tutor, $this->slot, 60);

    expect($second->is($first))->toBeTrue()->and(Booking::count())->toBe(1);
});

describe('refusing a booking', function () {
    it('will not book yourself', function () {
        expect(fn () => $this->bookings->start($this->tutor->user, $this->tutor, $this->slot, 60))
            ->toThrow(BookingException::class, 'yourself');
    });

    it('will not book a tutor who is not approved', function (string $state) {
        $tutor = TutorProfile::factory()->{$state}()->withWeekdayAvailability()->create();

        expect(fn () => $this->bookings->start($this->student, $tutor, $this->slot, 60))->toThrow(BookingException::class);
    })->with(['pending', 'suspended']);

    it('will not accept a session length that is not offered', function () {
        expect(fn () => $this->bookings->start($this->student, $this->tutor, $this->slot, 47))
            ->toThrow(BookingException::class, 'not offered');
    });

    it('will not accept a subject the tutor does not teach', function () {
        $other = Subject::factory()->create();

        expect(fn () => $this->bookings->start($this->student, $this->tutor, $this->slot, 60, $other->id))
            ->toThrow(BookingException::class, 'subject');
    });

    it('will not book outside the tutor’s hours', function (int $hour, int $minute) {
        expect(fn () => $this->bookings->start($this->student, $this->tutor, nextWeekdaySlot($hour, $minute), 60))
            ->toThrow(BookingException::class, 'no longer available');
    })->with([
        'before opening' => [7, 0],
        'after closing' => [18, 0],
        'would overrun the window' => [16, 30],
    ]);

    it('allows the last session that fits exactly', function () {
        expect($this->bookings->start($this->student, $this->tutor, nextWeekdaySlot(16, 0), 60))->toBeInstanceOf(Booking::class);
    });

    it('will not book a time on the weekend', function () {
        $saturday = nextWeekdaySlot(10)->next('Saturday')->setTime(10, 0);

        expect(fn () => $this->bookings->start($this->student, $this->tutor, $saturday, 60))->toThrow(BookingException::class);
    });

    it('will not book inside the minimum notice period', function () {
        config(['tutorbooking.defaults.booking.min_notice_minutes' => 60 * 24 * 10]);

        expect(fn () => $this->bookings->start($this->student, $this->tutor, nextWeekdaySlot(10), 60))->toThrow(BookingException::class);
    });

    it('will not book a time that is not on the tutor’s grid', function () {
        expect(fn () => $this->bookings->start($this->student, $this->tutor, $this->slot->addMinutes(10), 60))->toThrow(BookingException::class);
    });
});

describe('contention for a slot', function () {
    it('gives the slot to whoever holds it first', function () {
        $this->bookings->start($this->student, $this->tutor, $this->slot, 60);
        $rival = User::factory()->create(['role' => 'student']);

        expect(fn () => $this->bookings->start($rival, $this->tutor, $this->slot, 60))->toThrow(BookingException::class, 'no longer available');
    });

    it('blocks overlapping times, not just the identical one', function () {
        $this->bookings->start($this->student, $this->tutor, $this->slot, 60);
        $rival = User::factory()->create(['role' => 'student']);

        expect(fn () => $this->bookings->start($rival, $this->tutor, $this->slot->addMinutes(30), 60))->toThrow(BookingException::class)
            ->and(fn () => $this->bookings->start($rival, $this->tutor, $this->slot->subMinutes(30), 60))->toThrow(BookingException::class);

        // Back to back is fine.
        expect($this->bookings->start($rival, $this->tutor, $this->slot->addHour(), 60))->toBeInstanceOf(Booking::class);
    });

    it('frees the slot the moment a hold expires, without waiting for the tick', function () {
        $hold = $this->bookings->start($this->student, $this->tutor, $this->slot, 60);
        $hold->update(['hold_expires_at' => now()->subSecond()]);
        $rival = User::factory()->create(['role' => 'student']);

        $booking = $this->bookings->start($rival, $this->tutor, $this->slot, 60);

        expect($booking->student_id)->toBe($rival->id);
    });

    it('treats a confirmed booking as taken for good', function () {
        Booking::factory()->create(['profile_id' => $this->tutor->id])->update([
            'starts_at' => $this->slot, 'ends_at' => $this->slot->addHour(),
        ]);

        expect(fn () => $this->bookings->start($this->student, $this->tutor, $this->slot, 60))->toThrow(BookingException::class);
    });

    it('leaves the slot free again after a cancellation', function () {
        $booking = Booking::factory()->create(['profile_id' => $this->tutor->id]);
        $booking->update(['starts_at' => $this->slot, 'ends_at' => $this->slot->addHour(), 'status' => BookingStatus::Cancelled]);

        expect($this->bookings->start($this->student, $this->tutor, $this->slot, 60))->toBeInstanceOf(Booking::class);
    });
});

describe('student limits', function () {
    it('will not let a student be in two sessions at once, even with different tutors', function () {
        $this->bookings->start($this->student, $this->tutor, $this->slot, 60);
        $other = bookableTutor();

        expect(fn () => $this->bookings->start($this->student, $other, $this->slot->addMinutes(30), 60))
            ->toThrow(BookingException::class, 'already have a session');
    });

    it('caps how many unpaid holds one student can keep', function () {
        foreach ([10, 12, 14] as $hour) {
            $this->bookings->start($this->student, $this->tutor, nextWeekdaySlot($hour), 60);
        }

        expect(fn () => $this->bookings->start($this->student, $this->tutor, nextWeekdaySlot(16, 0)->subHours(1)->addMinutes(0)->setTime(9, 0), 60))
            ->toThrow(BookingException::class, 'unpaid bookings');
    });
});

it('applies the free first session and trial pricing through the quote', function () {
    app(TutoringSettings::class)->update(['money' => ['free_first_session' => true]]);

    $booking = $this->bookings->start($this->student, $this->tutor, $this->slot, 60);

    expect($booking->price_minor)->toBe(0)
        ->and($booking->list_price_minor)->toBe(6000)
        ->and($booking->is_free_first)->toBeTrue();
});
