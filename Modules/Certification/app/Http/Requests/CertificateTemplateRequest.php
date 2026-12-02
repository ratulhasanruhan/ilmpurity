<?php

namespace Modules\Certification\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Certification\Support\CertificateTemplateData;

class CertificateTemplateRequest extends FormRequest
{
    /**
     * The builder submits `template_data` as a JSON string.
     *
     * A file input forces the form to be sent as multipart FormData, which
     * would stringify every numeric font size on the way in; sending one JSON
     * scalar preserves the types.
     */
    protected function prepareForValidation(): void
    {
        if (is_string($this->input('template_data'))) {
            $this->merge([
                'template_data' => json_decode($this->input('template_data'), true),
            ]);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'type' => 'required|string|in:course,exam',
            'name' => 'required|string|max:255',
            'logo' => 'nullable|image|mimes:png,jpg,jpeg,svg,webp|max:1024',
            'remove_logo' => 'nullable|boolean',
            'template_data' => 'required|array',
            // Declared so `validated()` keeps it — without a rule the version
            // is stripped and the payload is mistaken for a legacy one.
            'template_data.version' => 'required|integer|in:'.CertificateTemplateData::VERSION,
            'template_data.category' => ['required', Rule::in(CertificateTemplateData::CATEGORIES)],
            'template_data.design' => ['required', Rule::in(CertificateTemplateData::DESIGNS)],
            'template_data.colorScheme' => 'required|array',
            'template_data.labels' => 'required|array',
            'template_data.content' => 'required|array',
            'template_data.content.certificateTitle' => 'required|string|max:255',
        ];
    }

    public function messages(): array
    {
        return [
            'template_data.required' => 'The certificate design could not be read. Please try again.',
            'template_data.content.certificateTitle.required' => 'The certificate title is required.',
        ];
    }

    /**
     * The validated payload, with the full `template_data` restored.
     *
     * `validated()` alone is not enough here: once a rule targets a specific
     * nested key (`template_data.content.certificateTitle`), Laravel's
     * validator drops every *other* key of that array — `organization`,
     * `instructorName`, and so on would silently vanish on save. The rules
     * above still run for error messages; the raw, JSON-decoded array (already
     * whitelisted a second time by `CertificateTemplateData::normalize()`) is
     * what actually gets stored.
     *
     * @return array<string, mixed>
     */
    public function certificateData(): array
    {
        return [
            ...$this->validated(),
            'template_data' => $this->input('template_data'),
        ];
    }

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }
}
