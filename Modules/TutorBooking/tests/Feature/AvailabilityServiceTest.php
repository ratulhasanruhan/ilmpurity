<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;
use Modules\TutorBooking\Models\AvailabilityRule;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\AvailabilityService;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->profile = TutorProfile::factory()->create(['timezone' => 'UTC']);
    $this->service = app(AvailabilityService::class);
});

it('stores weekly windows with normalised times', function () {
    $this->service->replaceWeeklyRules($this->profile, [
        ['weekday' => 1, 'starts_at' => '9:00', 'ends_at' => '12:30'],
        ['weekday' => '3', 'starts_at' => '14:00:00', 'ends_at' => '16:00'],
    ]);

    $rules = $this->profile->fresh()->availabilityRules;

    expect($rules)->toHaveCount(2)
        ->and($rules[0]->starts_at)->toBe('09:00:00')
        ->and($rules[0]->ends_at)->toBe('12:30:00')
        ->and($rules[1]->weekday)->toBe(3);
});

it('replaces the previous windows rather than adding to them', function () {
    AvailabilityRule::factory()->create(['profile_id' => $this->profile->id, 'weekday' => 2]);

    $this->service->replaceWeeklyRules($this->profile, [['weekday' => 4, 'starts_at' => '10:00', 'ends_at' => '11:00']]);

    expect(AvailabilityRule::where('profile_id', $this->profile->id)->pluck('weekday')->all())->toBe([4]);
});

it('allows clearing all windows', function () {
    AvailabilityRule::factory()->create(['profile_id' => $this->profile->id]);

    $this->service->replaceWeeklyRules($this->profile, []);

    expect($this->profile->fresh()->availabilityRules)->toHaveCount(0);
});

it('rejects invalid weekly windows', function (array $rules, string $field) {
    expect(fn () => $this->service->replaceWeeklyRules($this->profile, $rules))
        ->toThrow(ValidationException::class);

    try {
        $this->service->replaceWeeklyRules($this->profile, $rules);
    } catch (ValidationException $exception) {
        expect($exception->errors())->toHaveKey($field);
    }

    expect($this->profile->fresh()->availabilityRules)->toHaveCount(0);
})->with([
    'end before start' => [[['weekday' => 1, 'starts_at' => '12:00', 'ends_at' => '09:00']], 'rules.0.ends_at'],
    'zero length' => [[['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '09:00']], 'rules.0.ends_at'],
    'shorter than the shortest session' => [[['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '09:20']], 'rules.0.ends_at'],
    'overlapping windows' => [[
        ['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '12:00'],
        ['weekday' => 1, 'starts_at' => '11:00', 'ends_at' => '14:00'],
    ], 'rules'],
    'malformed time' => [[['weekday' => 1, 'starts_at' => '9am', 'ends_at' => '12:00']], 'rules'],
]);

it('accepts back-to-back windows on the same day', function () {
    $this->service->replaceWeeklyRules($this->profile, [
        ['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '12:00'],
        ['weekday' => 1, 'starts_at' => '12:00', 'ends_at' => '15:00'],
    ]);

    expect($this->profile->fresh()->availabilityRules)->toHaveCount(2);
});

it('limits the number of windows in one day', function () {
    $rules = array_map(fn (int $hour) => ['weekday' => 1, 'starts_at' => sprintf('%02d:00', $hour), 'ends_at' => sprintf('%02d:45', $hour)], range(8, 14));

    expect(fn () => $this->service->replaceWeeklyRules($this->profile, $rules))->toThrow(ValidationException::class);
});

describe('exceptions', function () {
    it('stores blocked days and extra windows', function () {
        $this->service->replaceExceptions($this->profile, [
            ['date' => now()->addDays(2)->toDateString(), 'kind' => 'blocked'],
            ['date' => now()->addDays(3)->toDateString(), 'kind' => 'extra', 'starts_at' => '10:00', 'ends_at' => '12:00', 'note' => 'Weekend class'],
        ]);

        $exceptions = $this->profile->fresh()->availabilityExceptions;

        expect($exceptions)->toHaveCount(2)
            ->and($exceptions[0]->kind)->toBe(AvailabilityExceptionKind::Blocked)
            ->and($exceptions[0]->starts_at)->toBeNull()
            ->and($exceptions[1]->starts_at)->toBe('10:00:00')
            ->and($exceptions[1]->note)->toBe('Weekend class');
    });

    it('drops dates that are already in the past', function () {
        $this->service->replaceExceptions($this->profile, [
            ['date' => now()->subDays(2)->toDateString(), 'kind' => 'blocked'],
            ['date' => now()->addDay()->toDateString(), 'kind' => 'blocked'],
        ]);

        expect($this->profile->fresh()->availabilityExceptions)->toHaveCount(1);
    });

    it('rejects invalid exceptions', function (array $exception) {
        expect(fn () => $this->service->replaceExceptions($this->profile, [$exception + ['date' => now()->addDay()->toDateString()]]))
            ->toThrow(ValidationException::class);
    })->with([
        'extra without times' => [['kind' => 'extra']],
        'only a start time' => [['kind' => 'blocked', 'starts_at' => '10:00']],
        'end before start' => [['kind' => 'blocked', 'starts_at' => '12:00', 'ends_at' => '10:00']],
    ]);

    it('replaces earlier exceptions', function () {
        $this->service->replaceExceptions($this->profile, [['date' => now()->addDay()->toDateString(), 'kind' => 'blocked']]);
        $this->service->replaceExceptions($this->profile, []);

        expect($this->profile->fresh()->availabilityExceptions)->toHaveCount(0);
    });
});
