<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * A short free-text reason, optional for a cancellation and required for a decline.
 */
class ReasonRequest extends FormRequest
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
            'reason' => [$this->routeIs('tutoring.bookings.decline') ? 'required' : 'nullable', 'string', 'min:3', 'max:300'],
        ];
    }
}
