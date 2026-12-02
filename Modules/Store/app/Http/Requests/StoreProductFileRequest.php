<?php

namespace Modules\Store\Http\Requests;

use App\Rules\RejectsExecutableExtension;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreProductFileRequest extends FormRequest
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
            'product_id' => 'required|exists:products,id',
            'files' => 'required_without_all:files_media_ids,chunked_upload_id|array|min:1|max:5',
            'files.*' => ['file', 'max:51200', new RejectsExecutableExtension],
            'files_media_ids' => 'required_without_all:files,chunked_upload_id|array|min:1|max:5',
            'files_media_ids.*' => 'integer|exists:media_items,id',
            'chunked_upload_id' => 'required_without_all:files,files_media_ids|integer|exists:chunked_uploads,id',
        ];
    }
}
