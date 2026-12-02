<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SubmitSubjectRequestRequest extends FormRequest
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
            'name' => [$this->user() ? 'nullable' : 'required', 'string', 'max:100'],
            'email' => [$this->user() ? 'nullable' : 'required', 'email', 'max:150'],
            'subject_name' => ['required', 'string', 'max:120'],
            'details' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
