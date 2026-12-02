<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProposeRescheduleRequest extends FormRequest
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
            'starts_at' => ['required', 'date', 'after:now'],
            'reason' => ['nullable', 'string', 'max:300'],
        ];
    }
}
