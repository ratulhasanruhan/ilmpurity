<?php

namespace Modules\TutorBooking\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\TutorBooking\Enums\SubjectRequestStatus;

class ReplyToSubjectRequestRequest extends FormRequest
{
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
            'status' => ['required', Rule::in(SubjectRequestStatus::values())],
            'admin_reply' => ['nullable', 'string', 'max:2000'],
        ];
    }
}
