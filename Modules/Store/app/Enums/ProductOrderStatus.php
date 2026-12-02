<?php

namespace Modules\Store\Enums;

enum ProductOrderStatus: string
{
    case PLACED = 'placed';
    case PROCESSING = 'processing';
    case DELIVERED = 'delivered';
    case CANCELED = 'canceled';

    public function getLabel(): string
    {
        return match ($this) {
            self::PLACED => 'Placed',
            self::PROCESSING => 'Processing',
            self::DELIVERED => 'Delivered',
            self::CANCELED => 'Canceled',
        };
    }

    /**
     * Statuses an order may move to from this one. Delivered and canceled are terminal.
     *
     * @return array<int, self>
     */
    public function allowedTransitions(): array
    {
        return match ($this) {
            self::PLACED => [self::PROCESSING, self::DELIVERED, self::CANCELED],
            self::PROCESSING => [self::DELIVERED, self::CANCELED],
            self::DELIVERED, self::CANCELED => [],
        };
    }

    public function canTransitionTo(self $status): bool
    {
        return in_array($status, $this->allowedTransitions(), true);
    }
}
