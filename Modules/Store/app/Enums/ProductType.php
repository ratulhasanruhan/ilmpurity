<?php

namespace Modules\Store\Enums;

enum ProductType: string
{
    case DIGITAL = 'digital';
    case PHYSICAL = 'physical';

    public function getLabel(): string
    {
        return match ($this) {
            self::DIGITAL => 'Digital',
            self::PHYSICAL => 'Physical',
        };
    }
}
