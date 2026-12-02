<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\TutorBooking\Services\TutoringSettings;

/**
 * The slot a student picked: when it starts, how long, and for which subject.
 * Used for the review page (query string) and for creating the hold (body).
 */
class BookingSlotRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'starts_at' => ['required', 'date'],
            'duration' => ['required', 'integer', Rule::in(app(TutoringSettings::class)->durations())],
            'subject_id' => ['nullable', 'integer'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
