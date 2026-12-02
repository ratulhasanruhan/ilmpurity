<?php

use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Contracts\BusyIntervalSource;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;
use Modules\TutorBooking\Models\AvailabilityException;
use Modules\TutorBooking\Models\AvailabilityRule;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\SlotService;
use Modules\TutorBooking\Support\Slot;

uses(RefreshDatabase::class);

/**
 * @param  array<int, array{0: int, 1: string, 2: string}>  $rules  [weekday, start, end]
 */
function tutorWithRules(string $timezone, array $rules): TutorProfile
{
    $profile = TutorProfile::factory()->approved()->create(['timezone' => $timezone]);

    foreach ($rules as [$weekday, $start, $end]) {
        AvailabilityRule::factory()->create([
            'profile_id' => $profile->id,
            'weekday' => $weekday,
            'starts_at' => $start,
            'ends_at' => $end,
        ]);
    }

    return $profile->fresh();
}

/**
 * @param  array<int, Slot>  $slots
 * @return array<int, string>
 */
function slotStarts(array $slots, string $timezone = 'UTC', string $format = 'H:i'): array
{
    return array_map(fn (Slot $slot) => $slot->start->setTimezone($timezone)->format($format), $slots);
}

beforeEach(function () {
    // Monday 2026-06-01, well before any slot, so notice never interferes.
    $this->now = CarbonImmutable::parse('2026-05-25 00:00:00', 'UTC');

    config([
        'tutorbooking.defaults.booking.min_notice_minutes' => 0,
        'tutorbooking.defaults.booking.buffer_minutes' => 0,
        'tutorbooking.defaults.booking.max_advance_days' => 365,
    ]);
});

it('offers every start time that fits inside a weekly window', function () {
    $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);

    $slots = app(SlotService::class)->forDay($profile, '2026-06-01', 60, 'UTC', $this->now);

    expect(slotStarts($slots))->toBe(['09:00', '09:30', '10:00', '10:30', '11:00']);
});

it('stops offering starts whose session would run past the window', function () {
    $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);

    expect(slotStarts(app(SlotService::class)->forDay($profile, '2026-06-01', 90, 'UTC', $this->now)))
        ->toBe(['09:00', '09:30', '10:00', '10:30']);
});

it('offers nothing on days without a rule', function () {
    $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);

    expect(app(SlotService::class)->forDay($profile, '2026-06-02', 60, 'UTC', $this->now))->toBe([]);
});

it('keeps starts on the tutor’s clock grid when a window begins off-grid', function () {
    $profile = tutorWithRules('UTC', [[1, '09:10:00', '11:00:00']]);

    expect(slotStarts(app(SlotService::class)->forDay($profile, '2026-06-01', 60, 'UTC', $this->now)))
        ->toBe(['09:30', '10:00']);
});

it('merges overlapping windows without duplicating slots', function () {
    $profile = tutorWithRules('UTC', [[1, '09:00:00', '11:00:00'], [1, '10:30:00', '12:00:00']]);

    expect(slotStarts(app(SlotService::class)->forDay($profile, '2026-06-01', 60, 'UTC', $this->now)))
        ->toBe(['09:00', '09:30', '10:00', '10:30', '11:00']);
});

it('applies the minimum notice from the supplied now', function () {
    config(['tutorbooking.defaults.booking.min_notice_minutes' => 60]);
    $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);
    $now = CarbonImmutable::parse('2026-06-01 09:20:00', 'UTC');

    expect(slotStarts(app(SlotService::class)->forDay($profile, '2026-06-01', 30, 'UTC', $now)))
        ->toBe(['10:30', '11:00', '11:30']);
});

it('does not offer slots beyond the booking horizon', function () {
    config(['tutorbooking.defaults.booking.max_advance_days' => 7]);
    $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);

    expect(app(SlotService::class)->forDay($profile, '2026-06-01', 60, 'UTC', CarbonImmutable::parse('2026-06-01 00:00:00', 'UTC')))->not->toBe([])
        ->and(app(SlotService::class)->forDay($profile, '2026-07-06', 60, 'UTC', CarbonImmutable::parse('2026-06-01 00:00:00', 'UTC')))->toBe([]);
});

describe('exceptions', function () {
    it('removes the whole day when it is blocked', function () {
        $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);
        AvailabilityException::factory()->create(['profile_id' => $profile->id, 'date' => '2026-06-01']);

        expect(app(SlotService::class)->forDay($profile->fresh(), '2026-06-01', 60, 'UTC', $this->now))->toBe([]);
    });

    it('removes only the blocked hours', function () {
        $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);
        AvailabilityException::factory()->create([
            'profile_id' => $profile->id, 'date' => '2026-06-01',
            'starts_at' => '10:00:00', 'ends_at' => '10:30:00',
        ]);

        expect(slotStarts(app(SlotService::class)->forDay($profile->fresh(), '2026-06-01', 60, 'UTC', $this->now)))
            ->toBe(['09:00', '10:30', '11:00']);
    });

    it('adds an extra window on a day the weekly rules do not cover', function () {
        $profile = tutorWithRules('UTC', [[1, '09:00:00', '12:00:00']]);
        AvailabilityException::factory()->create([
            'profile_id' => $profile->id, 'date' => '2026-06-06', 'kind' => AvailabilityExceptionKind::Extra,
            'starts_at' => '10:00:00', 'ends_at' => '12:00:00',
        ]);

        expect(slotStarts(app(SlotService::class)->forDay($profile->fresh(), '2026-06-06', 60, 'UTC', $this->now)))
            ->toBe(['10:00', '10:30', '11:00']);
    });
});

describe('busy time', function () {
    it('leaves out starts that overlap a commitment and its buffer', function () {
        config(['tutorbooking.defaults.booking.buffer_minutes' => 15]);
        $profile = tutorWithRules('UTC', [[1, '09:00:00', '14:00:00']]);

        app()->bind(BusyIntervalSource::class, fn () => new class implements BusyIntervalSource
        {
            public function intervals(TutorProfile $profile, CarbonImmutable $fromUtc, CarbonImmutable $toUtc, ?int $exceptBookingId = null): array
            {
                return [[CarbonImmutable::parse('2026-06-01 10:00:00', 'UTC'), CarbonImmutable::parse('2026-06-01 11:00:00', 'UTC')]];
            }
        });

        // Busy 10:00-11:00 plus a 15 minute buffer blocks 09:45-11:15.
        expect(slotStarts(app(SlotService::class)->forDay($profile, '2026-06-01', 60, 'UTC', $this->now)))
            ->toBe(['11:30', '12:00', '12:30', '13:00']);
    });
});

describe('time zones', function () {
    it('shows a tutor’s hours on the viewer’s calendar day', function () {
        // 09:00-12:00 New York (EDT, UTC-4) is 13:00-16:00 UTC, 22:00-01:00 in Tokyo.
        $profile = tutorWithRules('America/New_York', [[1, '09:00:00', '12:00:00']]);
        $service = app(SlotService::class);

        $monday = $service->forDay($profile, '2026-06-01', 60, 'Asia/Tokyo', $this->now);
        $tuesday = $service->forDay($profile, '2026-06-02', 60, 'Asia/Tokyo', $this->now);

        expect(slotStarts($monday, 'Asia/Tokyo'))->toBe(['22:00', '22:30', '23:00', '23:30'])
            ->and(slotStarts($tuesday, 'Asia/Tokyo'))->toBe(['00:00']);
    });

    it('returns UTC instants regardless of who is looking', function () {
        $profile = tutorWithRules('America/New_York', [[1, '09:00:00', '10:00:00']]);

        $slot = app(SlotService::class)->forDay($profile, '2026-06-01', 30, 'America/Los_Angeles', $this->now)[0];

        expect($slot->toArray())->toBe(['starts_at' => '2026-06-01T13:00:00Z', 'ends_at' => '2026-06-01T13:30:00Z']);
    });

    it('loses an hour of slots on the spring-forward day', function () {
        // Sunday 2026-03-08 in New York: 00:00-06:00 local is only 5 real hours.
        $profile = tutorWithRules('America/New_York', [[0, '00:00:00', '06:00:00']]);
        $now = CarbonImmutable::parse('2026-03-01 00:00:00', 'UTC');

        $slots = app(SlotService::class)->between(
            $profile,
            CarbonImmutable::parse('2026-03-08 00:00:00', 'UTC'),
            CarbonImmutable::parse('2026-03-09 00:00:00', 'UTC'),
            60,
            $now,
        );

        expect($slots)->toHaveCount(9)
            ->and($slots[0]->start->toIso8601ZuluString())->toBe('2026-03-08T05:00:00Z')
            ->and(end($slots)->end->toIso8601ZuluString())->toBe('2026-03-08T10:00:00Z');
    });

    it('gains an hour of slots on the fall-back day', function () {
        // Sunday 2026-11-01 in New York: 00:00-06:00 local is 7 real hours.
        $profile = tutorWithRules('America/New_York', [[0, '00:00:00', '06:00:00']]);
        $now = CarbonImmutable::parse('2026-10-25 00:00:00', 'UTC');

        $slots = app(SlotService::class)->between(
            $profile,
            CarbonImmutable::parse('2026-11-01 00:00:00', 'UTC'),
            CarbonImmutable::parse('2026-11-02 00:00:00', 'UTC'),
            60,
            $now,
        );

        expect($slots)->toHaveCount(13)
            ->and($slots[0]->start->toIso8601ZuluString())->toBe('2026-11-01T04:00:00Z')
            ->and(end($slots)->end->toIso8601ZuluString())->toBe('2026-11-01T11:00:00Z');
    });

    it('keeps the same local hours either side of a daylight-saving change', function () {
        $profile = tutorWithRules('Europe/London', [[1, '09:00:00', '10:00:00']]);
        $service = app(SlotService::class);

        // Monday before and after the 2026-03-29 change: 09:00 local is 09:00Z, then 08:00Z.
        $before = $service->forDay($profile, '2026-03-23', 30, 'UTC', CarbonImmutable::parse('2026-03-01', 'UTC'));
        $after = $service->forDay($profile, '2026-03-30', 30, 'UTC', CarbonImmutable::parse('2026-03-01', 'UTC'));

        expect(slotStarts($before))->toBe(['09:00', '09:30'])
            ->and(slotStarts($after))->toBe(['08:00', '08:30']);
    });
});

describe('day counts', function () {
    it('counts slots per viewer day, including days with none', function () {
        $profile = tutorWithRules('UTC', [[1, '09:00:00', '11:00:00'], [3, '09:00:00', '10:00:00']]);

        $counts = app(SlotService::class)->dayCounts($profile, '2026-06-01', 4, 60, 'UTC', $this->now);

        expect($counts)->toBe(['2026-06-01' => 3, '2026-06-02' => 0, '2026-06-03' => 1, '2026-06-04' => 0]);
    });
});
