<?php

namespace Modules\TutorBooking\Http\Requests;

use DateTimeZone;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;
use Modules\TutorBooking\Enums\CredentialType;
use Modules\TutorBooking\Enums\ProficiencyLevel;
use Modules\TutorBooking\Enums\TeachingStyle;

/**
 * Validates one section of the tutor profile editor; the section comes from
 * the route (PUT /tutoring/profile/{section}).
 */
class UpdateProfileSectionRequest extends FormRequest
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
        return match ($this->route('section')) {
            'basics' => [
                'headline' => ['required', 'string', 'max:120'],
                'bio' => ['required', 'string', 'min:50', 'max:3000'],
                'country' => ['required', 'string', 'max:100'],
                'city' => ['nullable', 'string', 'max:100'],
                'timezone' => ['required', 'string', Rule::in(DateTimeZone::listIdentifiers())],
                'languages' => ['required', 'array', 'min:1', 'max:10'],
                'languages.*' => ['string', 'max:40'],
                'social_links' => ['nullable', 'array', 'max:6'],
                'social_links.*' => ['nullable', 'url', 'max:255'],
            ],
            'teaching' => [
                'teaching_style' => ['nullable', Rule::in(TeachingStyle::values())],
                'best_for' => ['nullable', 'array', 'max:8'],
                'best_for.*' => ['string', 'max:40'],
                'experience_years' => ['required', 'integer', 'min:0', 'max:60'],
                'intro_video_url' => ['nullable', 'url', 'max:255'],
            ],
            'subjects' => [
                'hourly_rate' => ['required', 'numeric', 'min:1', 'max:10000'],
                'trial_rate' => ['nullable', 'numeric', 'min:0', 'lte:hourly_rate'],
                'subjects' => ['required', 'array', 'min:1', 'max:20'],
                'subjects.*.subject_id' => ['required', 'integer', 'distinct', Rule::exists('tutoring_subjects', 'id')->where('is_active', true)],
                'subjects.*.level' => ['nullable', Rule::in(ProficiencyLevel::values())],
                'subjects.*.rate' => ['nullable', 'numeric', 'min:1', 'max:10000'],
            ],
            'experience' => [
                'credentials' => ['nullable', 'array', 'max:15'],
                'credentials.*.type' => ['required', Rule::in(CredentialType::values())],
                'credentials.*.title' => ['required', 'string', 'max:150'],
                'credentials.*.institution' => ['nullable', 'string', 'max:150'],
                'credentials.*.year_from' => ['nullable', 'integer', 'min:1950', 'max:'.(now()->year + 1)],
                'credentials.*.year_to' => ['nullable', 'integer', 'min:1950', 'max:'.(now()->year + 8), 'gte:credentials.*.year_from'],
                'credentials.*.description' => ['nullable', 'string', 'max:500'],
            ],
            'availability' => [
                'rules' => ['nullable', 'array', 'max:42'],
                'rules.*.weekday' => ['required', 'integer', 'between:0,6'],
                'rules.*.starts_at' => ['required', 'string', 'max:8'],
                'rules.*.ends_at' => ['required', 'string', 'max:8'],
                'exceptions' => ['nullable', 'array', 'max:200'],
                'exceptions.*.date' => ['required', 'date_format:Y-m-d'],
                'exceptions.*.kind' => ['required', Rule::in(array_column(AvailabilityExceptionKind::cases(), 'value'))],
                'exceptions.*.starts_at' => ['nullable', 'string', 'max:8'],
                'exceptions.*.ends_at' => ['nullable', 'string', 'max:8'],
                'exceptions.*.note' => ['nullable', 'string', 'max:120'],
            ],
            default => [],
        };
    }
}
