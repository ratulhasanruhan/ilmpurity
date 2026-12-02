<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\TutorBooking\Enums\ApprovalMode;

class UpdateTutoringSettingsRequest extends FormRequest
{
    /**
     * Session lengths an administrator may offer.
     *
     * @var array<int, int>
     */
    public const ALLOWED_DURATIONS = [15, 30, 45, 60, 90, 120, 180];

    public function authorize(): bool
    {
        return $this->user()?->role === 'admin';
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'booking' => ['required', 'array'],
            'booking.durations' => ['required', 'array', 'min:1'],
            'booking.durations.*' => ['integer', 'distinct', Rule::in(self::ALLOWED_DURATIONS)],
            'booking.default_duration' => [
                'required',
                'integer',
                function (string $attribute, mixed $value, \Closure $fail): void {
                    if (! in_array((int) $value, array_map('intval', (array) $this->input('booking.durations')), true)) {
                        $fail('The default duration must be one of the allowed durations.');
                    }
                },
            ],
            'booking.hold_minutes' => ['required', 'integer', 'min:3', 'max:60'],
            'booking.min_notice_minutes' => ['required', 'integer', 'min:0', 'max:10080'],
            'booking.buffer_minutes' => ['required', 'integer', 'min:0', 'max:120'],
            'booking.early_join_minutes' => ['required', 'integer', 'min:0', 'max:60'],
            'booking.no_show_grace_minutes' => ['required', 'integer', 'min:1', 'max:60'],
            'booking.approval_mode' => ['required', Rule::in(ApprovalMode::values())],
            'booking.request_response_hours' => ['required', 'integer', 'min:1', 'max:168'],
            'booking.max_advance_days' => ['required', 'integer', 'min:1', 'max:365'],

            'tutors' => ['required', 'array'],
            'tutors.applications_open' => ['required', 'boolean'],

            'sessions' => ['sometimes', 'array'],
            'sessions.jitsi_domain' => ['required_with:sessions', 'string', 'max:120', 'regex:/^[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:\d{2,5})?$/i'],
            'recordings' => ['sometimes', 'array'],
            'recordings.enabled' => ['required_with:recordings', 'boolean'],

            'money' => ['required', 'array'],
            'money.escrow_buffer_days' => ['required', 'integer', 'min:0', 'max:30'],
            'money.commission_percent' => ['nullable', 'numeric', 'min:0', 'max:100'],
            'money.refund_tiers' => ['required', 'array', 'min:1', 'max:6'],
            'money.refund_tiers.*.hours_before' => ['required', 'integer', 'min:0', 'max:720', 'distinct'],
            'money.refund_tiers.*.refund_percent' => ['required', 'integer', 'min:0', 'max:100'],
            'money.free_first_session' => ['required', 'boolean'],
        ];
    }

    /**
     * Cast numeric strings so the stored overrides compare equal to the
     * integer and boolean defaults in config.
     *
     * @return array<string, array<string, mixed>>
     */
    public function settings(): array
    {
        $data = $this->validated();

        foreach (['durations'] as $list) {
            $data['booking'][$list] = array_values(array_map('intval', $data['booking'][$list]));
        }

        foreach (['default_duration', 'hold_minutes', 'min_notice_minutes', 'buffer_minutes', 'early_join_minutes', 'no_show_grace_minutes', 'request_response_hours', 'max_advance_days'] as $field) {
            $data['booking'][$field] = (int) $data['booking'][$field];
        }

        if (isset($data['recordings'])) {
            $data['recordings']['enabled'] = (bool) $data['recordings']['enabled'];
        }

        if (isset($data['sessions'])) {
            $data['sessions']['jitsi_domain'] = strtolower($data['sessions']['jitsi_domain']);
        }

        $data['tutors']['applications_open'] = (bool) $data['tutors']['applications_open'];
        $data['money']['escrow_buffer_days'] = (int) $data['money']['escrow_buffer_days'];
        $data['money']['commission_percent'] = $data['money']['commission_percent'] === null || $data['money']['commission_percent'] === ''
            ? null
            : (float) $data['money']['commission_percent'];
        $data['money']['free_first_session'] = (bool) $data['money']['free_first_session'];
        $data['money']['refund_tiers'] = array_values(array_map(fn (array $tier) => [
            'hours_before' => (int) $tier['hours_before'],
            'refund_percent' => (int) $tier['refund_percent'],
        ], $data['money']['refund_tiers']));

        return $data;
    }
}
