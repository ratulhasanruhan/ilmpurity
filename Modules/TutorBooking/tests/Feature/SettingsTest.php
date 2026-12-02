<?php

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Database\Seeders\TutorBookingDatabaseSeeder;
use Modules\TutorBooking\Enums\ApprovalMode;
use Modules\TutorBooking\Services\TutoringSettings;

uses(RefreshDatabase::class);

/**
 * A complete, valid settings payload (the page always submits every field).
 *
 * @param  array<string, array<string, mixed>>  $overrides
 * @return array<string, array<string, mixed>>
 */
function tutoringPayload(array $overrides = []): array
{
    $payload = [
        'booking' => [
            'durations' => [30, 60],
            'default_duration' => 60,
            'hold_minutes' => 15,
            'min_notice_minutes' => 120,
            'buffer_minutes' => 10,
            'early_join_minutes' => 5,
            'no_show_grace_minutes' => 20,
            'approval_mode' => 'manual',
            'request_response_hours' => 12,
            'max_advance_days' => 45,
        ],
        'tutors' => ['applications_open' => true],
        'money' => [
            'escrow_buffer_days' => 5,
            'commission_percent' => 20,
            'refund_tiers' => [
                ['hours_before' => 48, 'refund_percent' => 100],
                ['hours_before' => 0, 'refund_percent' => 25],
            ],
            'free_first_session' => true,
        ],
    ];

    foreach ($overrides as $group => $fields) {
        $payload[$group] = array_replace($payload[$group] ?? [], $fields);
    }

    return $payload;
}

beforeEach(function () {
    seedSystemSetting(['instructor_revenue' => 70, 'description' => 'd', 'keywords' => 'k', 'author' => 'a']);

    $this->admin = User::factory()->create(['role' => 'admin']);
    $this->settings = app(TutoringSettings::class);
});

it('falls back to the shipped defaults when nothing is saved', function () {
    expect($this->settings->durations())->toBe([30, 45, 60, 90])
        ->and($this->settings->defaultDuration())->toBe(60)
        ->and($this->settings->holdMinutes())->toBe(10)
        ->and($this->settings->approvalMode())->toBe(ApprovalMode::Auto)
        ->and($this->settings->escrowBufferDays())->toBe(3);
});

it('follows the site instructor revenue share unless a commission is set', function () {
    expect($this->settings->commissionPercent())->toBe(30.0);

    $this->settings->update(tutoringPayload());

    expect($this->settings->commissionPercent())->toBe(20.0);
});

it('lists refund tiers from the longest lead time down', function () {
    $this->settings->update(tutoringPayload(['money' => ['refund_tiers' => [
        ['hours_before' => 0, 'refund_percent' => 0],
        ['hours_before' => 24, 'refund_percent' => 100],
        ['hours_before' => 12, 'refund_percent' => 50],
    ]]]));

    expect(array_column($this->settings->refundTiers(), 'hours_before'))->toBe([24, 12, 0]);
});

it('stores only the values that differ from the defaults', function () {
    $this->settings->update(tutoringPayload(['booking' => ['hold_minutes' => 10, 'approval_mode' => 'manual']]));

    $stored = Setting::where('type', 'tutoring')->firstOrFail()->fields;

    expect($stored['booking'])->toHaveKey('approval_mode')
        ->and($stored['booking'])->not->toHaveKey('hold_minutes')
        ->and($stored['booking'])->not->toHaveKey('default_duration');
});

it('lets a changed default reach a site that never customised that value', function () {
    $this->settings->update(tutoringPayload(['booking' => ['hold_minutes' => 10]]));

    config(['tutorbooking.defaults.booking.hold_minutes' => 20]);

    expect(app()->make(TutoringSettings::class)->holdMinutes())->toBe(20);
});

it('shows the settings page to an admin with the merged settings', function () {
    $this->actingAs($this->admin)
        ->get(route('tutoring.admin.settings.edit'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('TutorBooking/admin/settings', false)
            ->where('settings.booking.hold_minutes', 10)
            ->where('settings.money.escrow_buffer_days', 3)
            ->has('options.durations')
            ->has('tick.lastRun')
        );
});

it('saves valid settings and reports success', function () {
    $this->actingAs($this->admin)
        ->put(route('tutoring.admin.settings.update'), tutoringPayload())
        ->assertSessionHasNoErrors()
        ->assertSessionHas('success');

    $fresh = app()->make(TutoringSettings::class);

    expect($fresh->holdMinutes())->toBe(15)
        ->and($fresh->approvalMode())->toBe(ApprovalMode::Manual)
        ->and($fresh->durations())->toBe([30, 60])
        ->and($fresh->get('money.free_first_session'))->toBeTrue();
});

it('rejects invalid settings', function (array $overrides, string $field) {
    $this->actingAs($this->admin)
        ->put(route('tutoring.admin.settings.update'), tutoringPayload($overrides))
        ->assertSessionHasErrors($field);
})->with([
    'default length not offered' => [['booking' => ['default_duration' => 90]], 'booking.default_duration'],
    'no lengths offered' => [['booking' => ['durations' => []]], 'booking.durations'],
    'unsupported length' => [['booking' => ['durations' => [30, 47]]], 'booking.durations.1'],
    'unknown approval mode' => [['booking' => ['approval_mode' => 'maybe']], 'booking.approval_mode'],
    'hold too short' => [['booking' => ['hold_minutes' => 1]], 'booking.hold_minutes'],
    'negative notice' => [['booking' => ['min_notice_minutes' => -5]], 'booking.min_notice_minutes'],
    'commission above 100' => [['money' => ['commission_percent' => 120]], 'money.commission_percent'],
    'refund above 100' => [['money' => ['refund_tiers' => [['hours_before' => 24, 'refund_percent' => 150]]]], 'money.refund_tiers.0.refund_percent'],
    'duplicate tier' => [['money' => ['refund_tiers' => [['hours_before' => 24, 'refund_percent' => 100], ['hours_before' => 24, 'refund_percent' => 50]]]], 'money.refund_tiers.0.hours_before'],
    'no tiers' => [['money' => ['refund_tiers' => []]], 'money.refund_tiers'],
]);

it('allows an empty commission to follow the site revenue share', function () {
    $this->actingAs($this->admin)
        ->put(route('tutoring.admin.settings.update'), tutoringPayload(['money' => ['commission_percent' => null]]))
        ->assertSessionHasNoErrors();

    expect(app()->make(TutoringSettings::class)->commissionPercent())->toBe(30.0);
});

it('keeps instructors and students out of the settings', function (string $role) {
    $user = User::factory()->create(['role' => $role]);

    $this->actingAs($user)->get(route('tutoring.admin.settings.edit'))->assertRedirect();
    $this->actingAs($user)->put(route('tutoring.admin.settings.update'), tutoringPayload())->assertRedirect();

    expect(Setting::where('type', 'tutoring')->exists())->toBeFalse();
})->with(['instructor', 'student']);

it('sends guests to log in', function () {
    $this->get(route('tutoring.admin.settings.edit'))->assertRedirect();
});

it('seeds an empty settings row that keeps following the defaults', function () {
    $this->seed(TutorBookingDatabaseSeeder::class);
    $this->seed(TutorBookingDatabaseSeeder::class);

    expect(Setting::where('type', 'tutoring')->count())->toBe(1)
        ->and(Setting::where('type', 'tutoring')->first()->fields)->toBe([])
        ->and(app()->make(TutoringSettings::class)->holdMinutes())->toBe(10);
});

it('saves the session room server and the recording switch', function () {
    $this->actingAs($this->admin)
        ->put(route('tutoring.admin.settings.update'), tutoringPayload([
            'sessions' => ['jitsi_domain' => 'Meet.Example.com'],
            'recordings' => ['enabled' => false],
        ]))
        ->assertSessionHasNoErrors();

    $settings = app(TutoringSettings::class);

    expect($settings->get('sessions.jitsi_domain'))->toBe('meet.example.com')
        ->and($settings->get('recordings.enabled'))->toBeFalse();
});

it('rejects a session room server that is not a host name', function () {
    $this->actingAs($this->admin)
        ->put(route('tutoring.admin.settings.update'), tutoringPayload(['sessions' => ['jitsi_domain' => 'https://x.com/a b']]))
        ->assertSessionHasErrors('sessions.jitsi_domain');
});
