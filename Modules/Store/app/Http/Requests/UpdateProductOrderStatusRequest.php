<?php

namespace Modules\Store\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Store\Enums\ProductOrderStatus;
use Modules\Store\Models\ProductOrder;

class UpdateProductOrderStatusRequest extends FormRequest
{
    /**
     * Admins manage every order; instructors only their own.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        $order = $this->route('order');

        if (! $user || ! $order instanceof ProductOrder) {
            return false;
        }

        return $user->role === 'admin'
            || ($user->role === 'instructor' && $user->instructor_id === $order->instructor_id);
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', Rule::enum(ProductOrderStatus::class)],
            'mark_as_paid' => 'sometimes|boolean',
        ];
    }
}
