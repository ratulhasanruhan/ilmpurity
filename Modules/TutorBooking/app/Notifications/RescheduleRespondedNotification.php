<?php

namespace Modules\TutorBooking\Notifications;

use Modules\TutorBooking\Models\Booking;

class RescheduleRespondedNotification extends BookingNotification
{
    public function __construct(Booking $booking, private readonly bool $accepted)
    {
        parent::__construct($booking);
    }

    protected function title(): string
    {
        return $this->accepted ? 'New time accepted' : 'New time declined';
    }

    protected function description(): string
    {
        return $this->accepted
            ? $this->booking->student->name.' accepted the new time. The session is now on '.$this->when().'.'
            : $this->booking->student->name.' declined the new time. The session stays as planned.';
    }
}
