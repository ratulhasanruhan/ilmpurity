<?php

namespace Modules\TutorBooking\Notifications;

use Modules\TutorBooking\Models\Booking;

class SessionReminderNotification extends BookingNotification
{
    public function __construct(Booking $booking, private readonly bool $forTutor, private readonly bool $soon)
    {
        parent::__construct($booking);
    }

    protected function title(): string
    {
        return $this->soon ? 'Your session starts within the hour' : 'Your session is tomorrow';
    }

    protected function description(): string
    {
        $other = $this->forTutor ? $this->booking->student->name : $this->booking->profile->user->name;

        return 'Your session with '.$other.' starts on '.$this->when().'. You can join from the booking page a few minutes before.';
    }
}
