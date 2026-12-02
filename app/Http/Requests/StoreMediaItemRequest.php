<?php

namespace App\Http\Requests;

use App\Rules\RejectsExecutableExtension;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreMediaItemRequest extends FormRequest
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
        // Images support selecting up to 4 at once (see the upload dialog's
        // multi-select preview) and upload in a single request; documents
        // stay single-file.
        if ($this->input('group') === 'documents') {
            return [
                'media_folder_id' => 'nullable|exists:media_folders,id',
                'group' => 'required|in:documents',
                'file' => ['required', 'file', 'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,txt,csv', 'max:20480', new RejectsExecutableExtension],
            ];
        }

        return [
            'media_folder_id' => 'nullable|exists:media_folders,id',
            'group' => 'required|in:images',
            'files' => 'required|array|min:1|max:4',
            // 2MB matches this app's standing image-size policy (see the
            // same limit on the chunked-upload 'image' bucket in
            // ChunkInitiateRequest) — also keeps each request comfortably
            // under this server's php.ini post_max_size.
            'files.*' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp,svg', 'max:2048'],
        ];
    }
}
