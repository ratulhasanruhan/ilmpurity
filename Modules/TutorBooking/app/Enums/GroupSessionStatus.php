<?php

namespace Modules\TutorBooking\Enums;

/**
 * Where a group session is in its life.
 *
 * open      – accepting bookings; confirms early if the minimum is reached.
 * confirmed – minimum participants met; keeps selling seats until the
 *             deadline (or full) and runs.
 * cancelled – deadline passed below the minimum, or a tutor/admin ended it.
 * completed – the session ran to its end time.
 */
enum GroupSessionStatus: string
{
    case Open = 'open';
    case Confirmed = 'confirmed';
    case Cancelled = 'cancelled';
    case Completed = 'completed';

    public function label(): string
    {
        return match ($this) {
            self::Open => 'Booking open',
            self::Confirmed => 'Confirmed',
            self::Cancelled => 'Cancelled',
            self::Completed => 'Completed',
        };
    }

    /**
     * Students may still buy seats in these states.
     *
     * @return array<int, string>
     */
    public static function bookable(): array
    {
        return [self::Open->value, self::Confirmed->value];
    }
}
