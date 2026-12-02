<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\RefundPolicy;
use Modules\TutorBooking\Services\TutoringSettings;

uses(RefreshDatabase::class);

beforeEach(fn () => $this->policy = app(RefundPolicy::class));

it('follows the default tiers by how much notice was given', function (float $hours, int $percent) {
    expect($this->policy->percentForNotice($hours))->toBe($percent);
})->with([
    'a week ahead' => [168, 100],
    'exactly 24 hours' => [24, 100],
    '23 hours' => [23, 50],
    'exactly 12 hours' => [12, 50],
    '11 hours' => [11, 0],
    'minutes before' => [0.2, 0],
    'already started' => [-1, 0],
]);

it('follows tiers the admin customised', function () {
    app(TutoringSettings::class)->update(['money' => ['refund_tiers' => [
        ['hours_before' => 72, 'refund_percent' => 100],
        ['hours_before' => 0, 'refund_percent' => 20],
    ]]]);

    $policy = app()->make(RefundPolicy::class);

    expect($policy->percentForNotice(80))->toBe(100)
        ->and($policy->percentForNotice(10))->toBe(20);
});

it('refunds in full when the tutor cancels, whatever the notice', function () {
    $booking = Booking::factory()->startingAt(now()->addHour())->create();

    expect($this->policy->percentFor($booking->load('profile'), 'tutor'))->toBe(100)
        ->and($this->policy->percentFor($booking, 'system'))->toBe(100)
        ->and($this->policy->percentFor($booking, 'admin'))->toBe(100);
});

it('applies the tiers when the student cancels a confirmed session', function () {
    $far = Booking::factory()->startingAt(now()->addDays(3))->create();
    $near = Booking::factory()->startingAt(now()->addHours(2))->create();

    expect($this->policy->percentFor($far, 'student'))->toBe(100)
        ->and($this->policy->percentFor($near, 'student'))->toBe(0);
});

it('refunds in full a request the tutor never accepted, even close to the start', function () {
    $booking = Booking::factory()->pendingApproval()->startingAt(now()->addHour())->create();

    expect($this->policy->percentFor($booking, 'student'))->toBe(100);
});

it('refunds nothing for an unpaid hold', function () {
    expect($this->policy->percentFor(Booking::factory()->held()->create(), 'student'))->toBe(0);
});
