<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Data for a group session a tutor or admin creates.
 */
class StoreGroupSessionRequest extends FormRequest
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
            'profile_id' => [$this->routeIs('tutoring.admin.*') ? 'required' : 'nullable', 'integer', Rule::exists('tutoring_profiles', 'id')],
            'subject_id' => ['nullable', 'integer', Rule::exists('tutoring_subjects', 'id')],
            'title' => ['required', 'string', 'min:3', 'max:150'],
            'description' => ['nullable', 'string', 'max:2000'],
            'starts_at' => ['required', 'date', 'after:now'],
            'duration_min' => ['required', 'integer', 'min:15', 'max:480'],
            'delivery' => ['required', Rule::in(['online', 'offline'])],
            'location' => [$this->input('delivery') === 'offline' ? 'required' : 'nullable', 'string', 'max:200'],
            'min_participants' => ['required', 'integer', 'min:1', 'max:500', 'lte:max_participants'],
            'max_participants' => ['required', 'integer', 'min:1', 'max:500'],
            'price' => ['required', 'numeric', 'min:0', 'max:1000000'],
            'booking_deadline' => ['required', 'date', 'before:starts_at'],
        ];
    }
}
