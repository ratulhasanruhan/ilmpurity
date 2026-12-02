<?php

namespace Modules\Store\Enums;

enum ProductPaymentStatus: string
{
    case PAID = 'paid';
    case UNPAID = 'unpaid';

    public function getLabel(): string
    {
        return match ($this) {
            self::PAID => 'Paid',
            self::UNPAID => 'Unpaid',
        };
    }
}
