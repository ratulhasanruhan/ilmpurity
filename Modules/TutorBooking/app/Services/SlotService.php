<?php

namespace Modules\TutorBooking\Services;

use Carbon\CarbonImmutable;
use Illuminate\Support\Collection;
use Modules\TutorBooking\Contracts\BusyIntervalSource;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;
use Modules\TutorBooking\Models\AvailabilityException;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Support\Slot;

/**
 * Turns a tutor's weekly rules and one-off exceptions into bookable slots.
 *
 * Rules and exceptions are wall-clock times in the TUTOR's time zone, so they
 * keep their meaning across daylight-saving changes. Everything this service
 * returns is a UTC instant; the viewer's zone is only used to decide which
 * calendar day a slot belongs to. The server never trusts a client-supplied
 * wall-clock time: callers pass a date and a zone, never a local time.
 */
class SlotService
{
    public function __construct(
        private readonly TutoringSettings $settings,
        private readonly BusyIntervalSource $busy,
    ) {}

    /**
     * Bookable slots that start on the given calendar day of the viewer.
     *
     * @param  string  $date  Y-m-d in the viewer's time zone
     * @return array<int, Slot>
     */
    public function forDay(TutorProfile $profile, string $date, int $duration, string $viewerTimezone, ?CarbonImmutable $now = null): array
    {
        $dayStart = CarbonImmutable::parse($date, $viewerTimezone)->startOfDay();
        $dayEnd = $dayStart->addDay()->startOfDay();

        return $this->between($profile, $dayStart->utc(), $dayEnd->utc(), $duration, $now);
    }

    /**
     * Number of bookable slots per viewer calendar day, for a date strip.
     *
     * @param  string  $firstDate  Y-m-d in the viewer's time zone
     * @return array<string, int> Y-m-d => slot count, including days with none
     */
    public function dayCounts(TutorProfile $profile, string $firstDate, int $days, int $duration, string $viewerTimezone, ?CarbonImmutable $now = null): array
    {
        $first = CarbonImmutable::parse($firstDate, $viewerTimezone)->startOfDay();
        $last = $first->addDays($days)->startOfDay();

        $counts = [];

        for ($day = $first; $day < $last; $day = $day->addDay()->startOfDay()) {
            $counts[$day->toDateString()] = 0;
        }

        foreach ($this->between($profile, $first->utc(), $last->utc(), $duration, $now) as $slot) {
            $counts[$slot->start->setTimezone($viewerTimezone)->toDateString()]++;
        }

        return $counts;
    }

    /**
     * Every bookable slot whose start lies in [$fromUtc, $toUtc).
     *
     * @param  int|null  $exceptBookingId  Booking to treat as free, when moving it
     * @return array<int, Slot>
     */
    public function between(TutorProfile $profile, CarbonImmutable $fromUtc, CarbonImmutable $toUtc, int $duration, ?CarbonImmutable $now = null, ?int $exceptBookingId = null): array
    {
        $now = ($now ?? CarbonImmutable::now())->utc();
        $earliest = $now->addMinutes($this->settings->minNoticeMinutes());
        $latest = $now->addDays($this->settings->maxAdvanceDays());
        $buffer = $this->settings->bufferMinutes();
        $step = $this->settings->slotStepMinutes();

        $windows = $this->openWindows($profile, $fromUtc, $toUtc);

        $busy = array_map(
            fn (array $interval) => [$interval[0]->subMinutes($buffer), $interval[1]->addMinutes($buffer)],
            $this->busy->intervals($profile, $fromUtc->subHours(12), $toUtc->addDays(1), $exceptBookingId),
        );

        $slots = [];

        foreach ($windows as [$windowStart, $windowEnd]) {
            foreach ($this->startTimes($windowStart, $windowEnd, $duration, $step, $profile->timezone) as $start) {
                $end = $start->addMinutes($duration);

                if ($start < $fromUtc || $start >= $toUtc || $start < $earliest || $start > $latest) {
                    continue;
                }

                if ($this->overlapsAny($start, $end, $busy)) {
                    continue;
                }

                $slots[$start->getTimestamp()] = new Slot($start, $end);
            }
        }

        ksort($slots);

        return array_values($slots);
    }

    /**
     * The tutor's open windows (merged, UTC) that touch [$fromUtc, $toUtc).
     *
     * @return array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>
     */
    public function openWindows(TutorProfile $profile, CarbonImmutable $fromUtc, CarbonImmutable $toUtc): array
    {
        $tz = $profile->timezone;
        $rulesByWeekday = $profile->availabilityRules->groupBy('weekday');
        $exceptionsByDate = $profile->availabilityExceptions->groupBy(fn (AvailabilityException $exception) => $exception->date->toDateString());

        // One local day either side, because a local day can straddle the UTC range.
        $day = $fromUtc->setTimezone($tz)->startOfDay()->subDay();
        $lastDay = $toUtc->setTimezone($tz)->startOfDay()->addDay();

        $windows = [];

        for (; $day <= $lastDay; $day = $day->addDay()->startOfDay()) {
            $date = $day->toDateString();
            $dayWindows = [];

            foreach ($rulesByWeekday->get($day->dayOfWeek, []) as $rule) {
                $dayWindows[] = [$this->local($date, $rule->starts_at, $tz), $this->local($date, $rule->ends_at, $tz)];
            }

            foreach ($exceptionsByDate->get($date, collect()) as $exception) {
                $dayWindows = $this->applyException($dayWindows, $exception, $date, $tz);
            }

            array_push($windows, ...$dayWindows);
        }

        return $this->merge($windows);
    }

    /**
     * @param  array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>  $windows
     * @return array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>
     */
    private function applyException(array $windows, AvailabilityException $exception, string $date, string $tz): array
    {
        $wholeDay = $exception->starts_at === null || $exception->ends_at === null;

        if ($exception->kind === AvailabilityExceptionKind::Extra) {
            if (! $wholeDay) {
                $windows[] = [$this->local($date, $exception->starts_at, $tz), $this->local($date, $exception->ends_at, $tz)];
            }

            return $windows;
        }

        if ($wholeDay) {
            return [];
        }

        return $this->subtract(
            $windows,
            $this->local($date, $exception->starts_at, $tz),
            $this->local($date, $exception->ends_at, $tz),
        );
    }

    /**
     * Cut [$cutStart, $cutEnd) out of every window.
     *
     * @param  array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>  $windows
     * @return array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>
     */
    private function subtract(array $windows, CarbonImmutable $cutStart, CarbonImmutable $cutEnd): array
    {
        $result = [];

        foreach ($windows as [$start, $end]) {
            if ($cutEnd <= $start || $cutStart >= $end) {
                $result[] = [$start, $end];

                continue;
            }

            if ($cutStart > $start) {
                $result[] = [$start, $cutStart];
            }

            if ($cutEnd < $end) {
                $result[] = [$cutEnd, $end];
            }
        }

        return $result;
    }

    /**
     * Sort and join windows that overlap or touch.
     *
     * @param  array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>  $windows
     * @return array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>
     */
    private function merge(array $windows): array
    {
        $windows = array_values(array_filter($windows, fn (array $window) => $window[1] > $window[0]));

        usort($windows, fn (array $a, array $b) => $a[0] <=> $b[0]);

        $merged = [];

        foreach ($windows as [$start, $end]) {
            $lastIndex = array_key_last($merged);

            if ($lastIndex !== null && $start <= $merged[$lastIndex][1]) {
                if ($end > $merged[$lastIndex][1]) {
                    $merged[$lastIndex][1] = $end;
                }

                continue;
            }

            $merged[] = [$start, $end];
        }

        return $merged;
    }

    /**
     * Start instants inside a window, on the tutor's clock grid (:00, :30...)
     * so a 09:10 window start still offers 09:30, 10:00 and so on.
     *
     * @return Collection<int, CarbonImmutable>
     */
    private function startTimes(CarbonImmutable $windowStart, CarbonImmutable $windowEnd, int $duration, int $step, string $tz): Collection
    {
        $starts = collect();
        $cursor = $this->alignUp($windowStart, $step, $tz);

        while ($cursor->addMinutes($duration) <= $windowEnd) {
            $starts->push($cursor);
            $cursor = $cursor->addMinutes($step);
        }

        return $starts;
    }

    private function alignUp(CarbonImmutable $instant, int $step, string $tz): CarbonImmutable
    {
        $local = $instant->setTimezone($tz);
        $remainder = $local->minute % $step;

        if ($remainder === 0 && $local->second === 0) {
            return $instant;
        }

        return $local->setSecond(0)->addMinutes($remainder === 0 ? $step : $step - $remainder)->utc();
    }

    /**
     * @param  array<int, array{0: CarbonImmutable, 1: CarbonImmutable}>  $busy
     */
    private function overlapsAny(CarbonImmutable $start, CarbonImmutable $end, array $busy): bool
    {
        foreach ($busy as [$busyStart, $busyEnd]) {
            if ($start < $busyEnd && $end > $busyStart) {
                return true;
            }
        }

        return false;
    }

    /**
     * A wall-clock time on a date in the tutor's zone, as a UTC instant. A
     * time that does not exist (spring-forward gap) moves to the next valid one.
     */
    private function local(string $date, string $time, string $tz): CarbonImmutable
    {
        return CarbonImmutable::createFromFormat('Y-m-d H:i:s', $date.' '.substr($time, 0, 8), $tz)->utc();
    }
}
