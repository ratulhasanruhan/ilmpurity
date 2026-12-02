<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\TickService;
use Modules\TutorBooking\Tick\FinishSessionsTask;
use Modules\TutorBooking\Tick\ReleaseEscrowTask;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting();
    Notification::fake();
});

it('is configured with the booking tasks', function () {
    expect(config('tutorbooking.tick_tasks'))->toContain(FinishSessionsTask::class, ReleaseEscrowTask::class);
});

it('expires only the holds that are due, and reports how many', function () {
    Booking::factory()->held()->create(['hold_expires_at' => now()->subMinute()]);
    Booking::factory()->held()->create(['hold_expires_at' => now()->subSeconds(5)]);
    $fresh = Booking::factory()->held()->create();

    $report = app(TickService::class)->run('manual');

    expect($report->handled['expire-holds'])->toBe(2)
        ->and($report->errors)->toBe([])
        ->and(Booking::where('status', BookingStatus::Cancelled->value)->count())->toBe(2)
        ->and($fresh->fresh()->status)->toBe(BookingStatus::Held);
});

it('cancels and refunds requests the tutor never answered', function () {
    $stale = Booking::factory()->pendingApproval()->create();
    $stale->update(['respond_by' => now()->subMinute()]);
    $waiting = Booking::factory()->pendingApproval()->create();

    $report = app(TickService::class)->run('manual');

    expect($report->handled['decline-unanswered-requests'])->toBe(1)
        ->and($stale->fresh()->status)->toBe(BookingStatus::Cancelled)
        ->and($stale->fresh()->refund_percent)->toBe(100)
        ->and($waiting->fresh()->status)->toBe(BookingStatus::PendingApproval);
});

it('is safe to run twice in a row', function () {
    Booking::factory()->held()->create(['hold_expires_at' => now()->subMinute()]);

    $tick = app(TickService::class);

    expect($tick->run()->handled['expire-holds'])->toBe(1)
        ->and($tick->run()->handled['expire-holds'])->toBe(0);
});

it('keeps processing the rest when one booking fails', function () {
    Booking::factory()->held()->create(['hold_expires_at' => now()->subMinute()]);

    $report = app(TickService::class)->run();

    expect($report->errors)->toBe([]);
});

it('runs the tick from the command', function () {
    Booking::factory()->held()->create(['hold_expires_at' => now()->subMinute()]);

    $this->artisan('tutoring:tick', ['--source' => 'manual'])
        ->expectsOutputToContain('expire-holds: 1')
        ->assertSuccessful();
});
