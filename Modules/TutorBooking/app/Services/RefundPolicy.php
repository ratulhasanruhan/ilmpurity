<?php

namespace Modules\TutorBooking\Services;

use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;

/**
 * How much of the price goes back to the student when a booking is cancelled.
 */
class RefundPolicy
{
    public function __construct(private readonly TutoringSettings $settings) {}

    /**
     * Percentage refunded for a cancellation.
     *
     * @param  string  $actorType  student, tutor, admin or system
     */
    public function percentFor(Booking $booking, string $actorType): int
    {
        // Nothing was charged for a hold, so there is nothing to refund.
        if ($booking->status === BookingStatus::Held) {
            return 0;
        }

        // The tutor never accepted, or cancelled themselves: the student loses nothing.
        if ($booking->status === BookingStatus::PendingApproval || $actorType !== 'student') {
            return 100;
        }

        return $this->percentForNotice($booking->hoursUntilStart());
    }

    /**
     * The first tier (longest lead time first) the notice satisfies; 0% when none does.
     */
    public function percentForNotice(float $hoursBeforeStart): int
    {
        foreach ($this->settings->refundTiers() as $tier) {
            if ($hoursBeforeStart >= $tier['hours_before']) {
                return (int) $tier['refund_percent'];
            }
        }

        return 0;
    }
}
