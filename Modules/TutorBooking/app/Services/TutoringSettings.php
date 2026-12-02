<?php

namespace Modules\TutorBooking\Services;

use App\Models\Setting;
use Illuminate\Support\Arr;
use Modules\TutorBooking\Enums\ApprovalMode;

/**
 * Plugin settings: config defaults overlaid with what the admin saved.
 *
 * Only overrides are stored (one `settings` row of type "tutoring"), so a new
 * default shipped in a plugin update reaches sites that never changed it.
 */
class TutoringSettings
{
    public const TYPE = 'tutoring';

    /** @var array<string, mixed>|null */
    private ?array $merged = null;

    /**
     * Every setting, defaults included, grouped (booking, money).
     *
     * @return array<string, array<string, mixed>>
     */
    public function all(): array
    {
        return $this->merged ??= $this->merge(config('tutorbooking.defaults', []), $this->overrides());
    }

    public function get(string $key, mixed $default = null): mixed
    {
        return Arr::get($this->all(), $key, $default);
    }

    /**
     * Save changed values; anything equal to its default is not stored.
     *
     * @param  array<string, array<string, mixed>>  $values
     */
    public function update(array $values): void
    {
        $defaults = config('tutorbooking.defaults', []);
        $overrides = [];

        foreach ($values as $group => $fields) {
            foreach ($fields as $key => $value) {
                if (Arr::get($defaults, "{$group}.{$key}") !== $value) {
                    Arr::set($overrides, "{$group}.{$key}", $value);
                }
            }
        }

        Setting::query()->updateOrCreate(
            ['type' => self::TYPE, 'sub_type' => null],
            ['title' => 'Tutoring Settings', 'fields' => $overrides],
        );

        $this->merged = null;
    }

    /**
     * @return array<int, int>
     */
    public function durations(): array
    {
        return array_values(array_map('intval', $this->get('booking.durations', [])));
    }

    public function defaultDuration(): int
    {
        return (int) $this->get('booking.default_duration', 60);
    }

    public function holdMinutes(): int
    {
        return (int) $this->get('booking.hold_minutes', 10);
    }

    public function minNoticeMinutes(): int
    {
        return (int) $this->get('booking.min_notice_minutes', 0);
    }

    public function bufferMinutes(): int
    {
        return (int) $this->get('booking.buffer_minutes', 0);
    }

    public function approvalMode(): ApprovalMode
    {
        return ApprovalMode::tryFrom((string) $this->get('booking.approval_mode')) ?? ApprovalMode::Auto;
    }

    public function maxAdvanceDays(): int
    {
        return (int) $this->get('booking.max_advance_days', 60);
    }

    public function slotStepMinutes(): int
    {
        return max(5, (int) config('tutorbooking.slot_step_minutes', 30));
    }

    public function escrowBufferDays(): int
    {
        return (int) $this->get('money.escrow_buffer_days', 0);
    }

    /**
     * Platform commission in percent. Follows the site's instructor revenue
     * share unless the admin set one explicitly.
     */
    public function commissionPercent(): float
    {
        $configured = $this->get('money.commission_percent');

        if ($configured !== null) {
            return (float) $configured;
        }

        $instructorShare = (float) (app('system')?->fields['instructor_revenue'] ?? 70);

        return round(100 - $instructorShare, 2);
    }

    /**
     * Refund tiers, longest lead time first.
     *
     * @return array<int, array{hours_before: int, refund_percent: int}>
     */
    public function refundTiers(): array
    {
        $tiers = $this->get('money.refund_tiers', []);

        usort($tiers, fn (array $a, array $b) => $b['hours_before'] <=> $a['hours_before']);

        return $tiers;
    }

    /**
     * @return array<string, mixed>
     */
    private function overrides(): array
    {
        $row = Setting::query()->where('type', self::TYPE)->whereNull('sub_type')->first();

        return $row?->fields ?? [];
    }

    /**
     * Group-wise merge. Lists (durations, refund tiers) are replaced as a
     * whole, never merged element by element.
     *
     * @param  array<string, mixed>  $defaults
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function merge(array $defaults, array $overrides): array
    {
        foreach ($overrides as $group => $fields) {
            $defaults[$group] = array_replace($defaults[$group] ?? [], $fields);
        }

        return $defaults;
    }
}
