<?php

namespace Modules\Course\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Modules\Course\Models\CourseSection;

class UpdateSectionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'course_id' => 'required|exists:courses,id',
            'parent_id' => [
                'nullable',
                'integer',
                'exists:course_sections,id',
                function (string $attribute, mixed $value, \Closure $fail) {
                    if (! $value) {
                        return;
                    }
                    $parent = CourseSection::find($value);
                    if (! $parent || (int) $parent->course_id !== (int) $this->input('course_id')) {
                        $fail('The parent section must belong to the same course.');

                        return;
                    }
                    // Walk up the parent chain — the new parent cannot be the
                    // section itself or one of its descendants (a cycle).
                    $sectionId = (int) $this->route('id');
                    $cursor = $parent;
                    $guard = 0;
                    while ($cursor && $guard++ < 50) {
                        if ((int) $cursor->id === $sectionId) {
                            $fail('A section cannot be nested inside itself or its own sub-sections.');

                            return;
                        }
                        $cursor = $cursor->parent;
                    }
                },
            ],
        ];
    }
}
