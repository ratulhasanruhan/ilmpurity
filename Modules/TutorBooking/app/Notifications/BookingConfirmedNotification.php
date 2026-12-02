<?php

namespace Modules\TutorBooking\Notifications;

use Modules\TutorBooking\Models\Booking;

class BookingConfirmedNotification extends BookingNotification
{
    public function __construct(Booking $booking, private readonly bool $forTutor = false)
    {
        parent::__construct($booking);
    }

    protected function title(): string
    {
        return $this->forTutor ? 'New session booked' : 'Your session is confirmed';
    }

    protected function description(): string
    {
        return $this->forTutor
            ? $this->booking->student->name.' booked a session with you on '.$this->when().'.'
            : 'Your session with '.$this->booking->profile->user->name.' on '.$this->when().' is confirmed.';
    }
}
