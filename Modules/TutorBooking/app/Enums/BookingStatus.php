<?php

namespace Modules\TutorBooking\Enums;

/**
 * Where a booking is in its life. Every change goes through
 * BookingLifecycleService, which enforces the allowed moves below.
 */
enum BookingStatus: string
{
    /** A slot is reserved for the student while they pay. */
    case Held = 'held';

    /** Paid, waiting for the tutor to accept (manual confirmation mode). */
    case PendingApproval = 'pending_approval';

    case Confirmed = 'confirmed';

    case Completed = 'completed';

    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Held => 'Awaiting payment',
            self::PendingApproval => 'Waiting for the tutor',
            self::Confirmed => 'Confirmed',
            self::Completed => 'Completed',
            self::Cancelled => 'Cancelled',
        };
    }

    /**
     * Statuses a booking may move to from this one.
     *
     * @return array<int, self>
     */
    public function allowedNext(): array
    {
        return match ($this) {
            self::Held => [self::PendingApproval, self::Confirmed, self::Cancelled],
            self::PendingApproval => [self::Confirmed, self::Cancelled],
            self::Confirmed => [self::Completed, self::Cancelled],
            self::Completed, self::Cancelled => [],
        };
    }

    public function canMoveTo(self $next): bool
    {
        return in_array($next, $this->allowedNext(), true);
    }

    /**
     * Statuses that occupy the tutor's calendar. An unpaid hold only does so
     * until it expires; see Booking::scopeBlocking().
     *
     * @return array<int, string>
     */
    public static function blocking(): array
    {
        return [self::Held->value, self::PendingApproval->value, self::Confirmed->value];
    }

    public function isFinal(): bool
    {
        return $this->allowedNext() === [];
    }
}
