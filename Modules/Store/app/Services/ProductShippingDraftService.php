<?php

namespace Modules\Store\Services;

use Modules\Store\Models\ProductShippingDraft;

class ProductShippingDraftService
{
    /**
     * @param  array{quantity: int, name: string, phone: string, address: string, city: string, postal_code: string}  $data
     */
    public function save(int $userId, int $productId, array $data): ProductShippingDraft
    {
        return ProductShippingDraft::updateOrCreate(
            ['user_id' => $userId],
            [...$data, 'product_id' => $productId],
        );
    }

    public function findFor(int $userId, int $productId): ?ProductShippingDraft
    {
        return ProductShippingDraft::where('user_id', $userId)
            ->where('product_id', $productId)
            ->first();
    }

    /**
     * Fetch the draft and remove it, so it is only ever used for one order.
     */
    public function pull(int $userId, int $productId): ?ProductShippingDraft
    {
        $draft = $this->findFor($userId, $productId);
        $draft?->delete();

        return $draft;
    }

    public function pruneStale(): int
    {
        return ProductShippingDraft::where('updated_at', '<', now()->subDay())->delete();
    }
}
