<?php

namespace Modules\TutorBooking\Http\Requests;

use DateTimeZone;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\TutorBooking\Services\TutoringSettings;

class SlotsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'duration' => ['required', 'integer', Rule::in(app(TutoringSettings::class)->durations())],
            'timezone' => ['required', 'string', Rule::in(DateTimeZone::listIdentifiers())],
            'date' => ['nullable', 'date_format:Y-m-d'],
            'from' => ['nullable', 'date_format:Y-m-d'],
            'days' => ['nullable', 'integer', 'min:1', 'max:14'],
        ];
    }
}
