<?php

namespace App\Http\Requests;

use App\Services\Plugins\PluginManagerService;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ToggleCoreModuleRequest extends FormRequest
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
            'enabled' => ['required', 'boolean'],
            'module' => [
                'required',
                'string',
                Rule::in(app(PluginManagerService::class)->manageableCoreModules()),
            ],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'module' => $this->route('module'),
        ]);
    }
}
