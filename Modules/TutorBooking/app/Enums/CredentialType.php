<?php

namespace Modules\TutorBooking\Enums;

enum CredentialType: string
{
    case Education = 'education';
    case Experience = 'experience';
    case Certificate = 'certificate';

    /**
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_map(fn (self $type) => $type->value, self::cases());
    }
}
