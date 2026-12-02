<?php

namespace Modules\TutorBooking\Enums;

enum SubjectRequestStatus: string
{
    case Pending = 'pending';
    case Reviewing = 'reviewing';
    case Matched = 'matched';
    case Rejected = 'rejected';

    /**
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_map(fn (self $status) => $status->value, self::cases());
    }
}
