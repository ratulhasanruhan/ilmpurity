<?php

namespace Modules\TutorBooking\Services;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * Validates and stores a tutor's weekly hours and one-off exceptions.
 *
 * Times are wall-clock "H:i" strings in the tutor's own time zone. Both
 * methods replace everything the tutor had, so the editor can post the whole
 * schedule and a removed row simply disappears.
 */
class AvailabilityService
{
    private const MAX_WINDOWS_PER_DAY = 6;

    private const MAX_EXCEPTIONS = 200;

    private const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    public function __construct(private readonly TutoringSettings $settings) {}

    /**
     * @param  array<int, array{weekday: int|string, starts_at: string, ends_at: string}>  $rules
     *
     * @throws ValidationException
     */
    public function replaceWeeklyRules(TutorProfile $profile, array $rules): void
    {
        $normalized = $this->normalizeRules($rules);

        DB::transaction(function () use ($profile, $normalized) {
            $profile->availabilityRules()->delete();
            $profile->availabilityRules()->createMany($normalized);
        });

        $profile->unsetRelation('availabilityRules');
    }

    /**
     * @param  array<int, array{date: string, kind: string, starts_at?: string|null, ends_at?: string|null, note?: string|null}>  $exceptions
     *
     * @throws ValidationException
     */
    public function replaceExceptions(TutorProfile $profile, array $exceptions): void
    {
        if (count($exceptions) > self::MAX_EXCEPTIONS) {
            throw ValidationException::withMessages(['exceptions' => 'You can add at most '.self::MAX_EXCEPTIONS.' date exceptions.']);
        }

        $today = CarbonImmutable::now($profile->timezone)->toDateString();
        $normalized = [];

        foreach ($exceptions as $index => $exception) {
            // Past dates can no longer change anything, so they are dropped.
            if ($exception['date'] < $today) {
                continue;
            }

            $kind = AvailabilityExceptionKind::from($exception['kind']);
            $start = $this->time($exception['starts_at'] ?? null);
            $end = $this->time($exception['ends_at'] ?? null);

            if (($start === null) !== ($end === null)) {
                throw ValidationException::withMessages(["exceptions.{$index}.starts_at" => 'Give both a start and an end time, or neither.']);
            }

            if ($kind === AvailabilityExceptionKind::Extra && $start === null) {
                throw ValidationException::withMessages(["exceptions.{$index}.starts_at" => 'Extra availability needs a start and an end time.']);
            }

            if ($start !== null && $start >= $end) {
                throw ValidationException::withMessages(["exceptions.{$index}.ends_at" => 'The end time must be after the start time.']);
            }

            $normalized[] = [
                'date' => $exception['date'],
                'kind' => $kind->value,
                'starts_at' => $start,
                'ends_at' => $end,
                'note' => $exception['note'] ?? null,
            ];
        }

        DB::transaction(function () use ($profile, $normalized) {
            $profile->availabilityExceptions()->delete();
            $profile->availabilityExceptions()->createMany($normalized);
        });

        $profile->unsetRelation('availabilityExceptions');
    }

    /**
     * @param  array<int, array{weekday: int|string, starts_at: string, ends_at: string}>  $rules
     * @return array<int, array{weekday: int, starts_at: string, ends_at: string}>
     */
    private function normalizeRules(array $rules): array
    {
        $shortest = min($this->settings->durations() ?: [30]);
        $byDay = [];

        foreach ($rules as $index => $rule) {
            $weekday = (int) $rule['weekday'];
            $start = $this->time($rule['starts_at']);
            $end = $this->time($rule['ends_at']);

            if ($start === null || $end === null || $start >= $end) {
                throw ValidationException::withMessages(["rules.{$index}.ends_at" => 'The end time must be after the start time.']);
            }

            if ($this->minutesBetween($start, $end) < $shortest) {
                throw ValidationException::withMessages(["rules.{$index}.ends_at" => "A window must be at least {$shortest} minutes long."]);
            }

            $byDay[$weekday][] = ['weekday' => $weekday, 'starts_at' => $start, 'ends_at' => $end];
        }

        $normalized = [];

        foreach ($byDay as $weekday => $windows) {
            usort($windows, fn (array $a, array $b) => $a['starts_at'] <=> $b['starts_at']);

            if (count($windows) > self::MAX_WINDOWS_PER_DAY) {
                throw ValidationException::withMessages(['rules' => 'At most '.self::MAX_WINDOWS_PER_DAY.' windows per day are allowed.']);
            }

            foreach ($windows as $i => $window) {
                if ($i > 0 && $window['starts_at'] < $windows[$i - 1]['ends_at']) {
                    throw ValidationException::withMessages(['rules' => 'Your hours on '.self::DAY_NAMES[$weekday].' overlap.']);
                }
            }

            array_push($normalized, ...$windows);
        }

        return $normalized;
    }

    /**
     * "9:30" or "09:30" or "09:30:00" to "09:30:00"; null for empty input.
     */
    private function time(?string $value): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        if (preg_match('/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/', $value, $matches) !== 1) {
            throw ValidationException::withMessages(['rules' => "\"{$value}\" is not a valid time."]);
        }

        return sprintf('%02d:%s:00', (int) $matches[1], $matches[2]);
    }

    private function minutesBetween(string $start, string $end): int
    {
        [$sh, $sm] = array_map('intval', explode(':', $start));
        [$eh, $em] = array_map('intval', explode(':', $end));

        return ($eh * 60 + $em) - ($sh * 60 + $sm);
    }
}
