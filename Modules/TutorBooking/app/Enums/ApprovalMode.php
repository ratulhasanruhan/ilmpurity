<?php

namespace Modules\TutorBooking\Enums;

enum ApprovalMode: string
{
    case Auto = 'auto';
    case Manual = 'manual';

    /**
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_map(fn (self $mode) => $mode->value, self::cases());
    }
}
