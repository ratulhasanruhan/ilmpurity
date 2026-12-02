<?php

namespace Modules\TutorBooking\Enums;

/**
 * Trust badge shown on a tutor card, earned from delivered sessions and rating.
 */
enum TutorBadge: string
{
    case Newcomer = 'newcomer';
    case Super = 'super';
    case Elite = 'elite';

    public function label(): string
    {
        return match ($this) {
            self::Newcomer => 'Newcomer',
            self::Super => 'Super tutor',
            self::Elite => 'Elite tutor',
        };
    }

    public static function earnedBy(int $sessionsCompleted, float $rating): self
    {
        return match (true) {
            $sessionsCompleted >= 200 && $rating >= 4.7 => self::Elite,
            $sessionsCompleted >= 50 && $rating >= 4.5 => self::Super,
            default => self::Newcomer,
        };
    }
}
