<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\PricingService;
use Modules\TutorBooking\Services\TutoringSettings;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting(['selling_currency' => 'EUR']);

    $this->student = User::factory()->create(['role' => 'student']);
    $this->tutor = bookableTutor(['hourly_rate_minor' => 6000, 'trial_rate_minor' => 1500]);
    $this->pricing = app(PricingService::class);
});

it('scales the hourly rate to the session length', function (int $minutes, int $expected) {
    $this->tutor->update(['trial_rate_minor' => null]);

    $quote = $this->pricing->quote($this->tutor->fresh(['subjects']), $minutes, null, $this->student);

    expect($quote->listPriceMinor)->toBe($expected)
        ->and($quote->priceMinor)->toBe($expected)
        ->and($quote->currency)->toBe('EUR');
})->with([[30, 3000], [45, 4500], [60, 6000], [90, 9000]]);

it('uses the tutor’s own rate for a subject when they set one', function () {
    $subject = $this->tutor->subjects->first();
    $this->tutor->subjects()->updateExistingPivot($subject->id, ['rate_override_minor' => 9000]);
    $this->tutor->update(['trial_rate_minor' => null]);

    $quote = $this->pricing->quote($this->tutor->fresh(['subjects']), 60, $subject, $this->student);

    expect($quote->rateMinor)->toBe(9000)->and($quote->priceMinor)->toBe(9000);
});

describe('trial price', function () {
    it('applies to the first shortest session with a tutor', function () {
        $quote = $this->pricing->quote($this->tutor, 30, null, $this->student);

        // 30 minutes lists at 3000; the trial price of 1500 is lower.
        expect($quote->isTrial)->toBeTrue()
            ->and($quote->listPriceMinor)->toBe(3000)
            ->and($quote->priceMinor)->toBe(1500);
    });

    it('never costs more than the normal price', function () {
        $this->tutor->update(['trial_rate_minor' => 8000]);

        expect($this->pricing->quote($this->tutor, 30, null, $this->student)->priceMinor)->toBe(3000);
    });

    it('does not apply to longer sessions', function () {
        $quote = $this->pricing->quote($this->tutor, 60, null, $this->student);

        expect($quote->isTrial)->toBeFalse()->and($quote->priceMinor)->toBe(6000);
    });

    it('does not apply once the student has booked this tutor', function () {
        Booking::factory()->create(['student_id' => $this->student->id, 'profile_id' => $this->tutor->id]);

        expect($this->pricing->quote($this->tutor, 30, null, $this->student)->isTrial)->toBeFalse();
    });

    it('is not used up by a booking that was cancelled or never paid', function () {
        Booking::factory()->status(BookingStatus::Cancelled)->create(['student_id' => $this->student->id, 'profile_id' => $this->tutor->id]);
        Booking::factory()->held()->create(['student_id' => $this->student->id, 'profile_id' => $this->tutor->id]);

        expect($this->pricing->quote($this->tutor, 30, null, $this->student)->isTrial)->toBeTrue();
    });
});

describe('free first session', function () {
    beforeEach(fn () => app(TutoringSettings::class)->update(['money' => ['free_first_session' => true]]));

    it('costs nothing the first time but still lists the tutor’s full price', function () {
        $quote = $this->pricing->quote($this->tutor, 60, null, $this->student);

        expect($quote->isFreeFirst)->toBeTrue()
            ->and($quote->priceMinor)->toBe(0)
            ->and($quote->listPriceMinor)->toBe(6000);
    });

    it('takes precedence over a trial price', function () {
        $quote = $this->pricing->quote($this->tutor, 30, null, $this->student);

        expect($quote->isFreeFirst)->toBeTrue()->and($quote->isTrial)->toBeFalse();
    });

    it('is only for a student’s first booking with anyone', function () {
        Booking::factory()->create(['student_id' => $this->student->id]);

        $quote = $this->pricing->quote($this->tutor, 60, null, $this->student);

        expect($quote->isFreeFirst)->toBeFalse()->and($quote->priceMinor)->toBe(6000);
    });

    it('is off unless the admin enabled it', function () {
        app(TutoringSettings::class)->update(['money' => ['free_first_session' => false]]);

        expect($this->pricing->quote($this->tutor, 60, null, $this->student)->isFreeFirst)->toBeFalse();
    });
});
