{{-- Shipping details for physical products. Posted with the checkout form and
     validated by Store's CaptureProductShipping middleware. --}}
@php
   $shippingFields = [
       ['name' => 'shipping_name', 'label' => __('Full name'), 'type' => 'text', 'default' => auth()->user()?->name],
       ['name' => 'shipping_phone', 'label' => __('Phone number'), 'type' => 'tel', 'default' => null],
   ];
@endphp

<div class="mb-5 space-y-3">
   <h3 class="text-base font-semibold">{{ __('Shipping address') }}</h3>

   @foreach ($shippingFields as $field)
      <div>
         <label
            for="{{ $field['name'] }}"
            class="mb-1 block text-sm font-medium"
         >{{ $field['label'] }} *</label>
         <input
            id="{{ $field['name'] }}"
            type="{{ $field['type'] }}"
            name="{{ $field['name'] }}"
            value="{{ old($field['name'], $field['default']) }}"
            required
            class="border-border w-full rounded-sm border px-3 py-2 text-sm"
         >
         @error($field['name'])
            <div class="text-sm text-red-600 dark:text-red-400">{{ $message }}</div>
         @enderror
      </div>
   @endforeach

   <div>
      <label
         for="shipping_address"
         class="mb-1 block text-sm font-medium"
      >{{ __('Delivery address') }} *</label>
      <textarea
         id="shipping_address"
         name="shipping_address"
         rows="3"
         required
         class="border-border w-full rounded-sm border px-3 py-2 text-sm"
      >{{ old('shipping_address') }}</textarea>
      @error('shipping_address')
         <div class="text-sm text-red-600 dark:text-red-400">{{ $message }}</div>
      @enderror
   </div>

   <div class="grid grid-cols-2 gap-3">
      @foreach ([['shipping_city', __('City')], ['shipping_postal_code', __('Postal code')]] as [$name, $label])
         <div>
            <label
               for="{{ $name }}"
               class="mb-1 block text-sm font-medium"
            >{{ $label }} *</label>
            <input
               id="{{ $name }}"
               type="text"
               name="{{ $name }}"
               value="{{ old($name) }}"
               required
               class="border-border w-full rounded-sm border px-3 py-2 text-sm"
            >
            @error($name)
               <div class="text-sm text-red-600 dark:text-red-400">{{ $message }}</div>
            @enderror
         </div>
      @endforeach
   </div>

   @error('quantity')
      <div class="text-sm text-red-600 dark:text-red-400">{{ $message }}</div>
   @enderror
</div>
