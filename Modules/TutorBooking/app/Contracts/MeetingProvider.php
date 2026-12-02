<?php

namespace Modules\TutorBooking\Contracts;

use Modules\TutorBooking\Models\Booking;

/**
 * Where an online session takes place.
 */
interface MeetingProvider
{
    /**
     * Stable identifier stored on the booking.
     */
    public function name(): string;

    /**
     * The address both participants open to meet. Must be stable for a booking
     * and impossible to guess from the booking's public details.
     */
    public function roomUrl(Booking $booking): string;
}
