<?php

namespace Modules\TutorBooking\Notifications;

/**
 * Tells a tutor a paid booking is waiting for their answer.
 */
class BookingRequestedNotification extends BookingNotification
{
    protected function title(): string
    {
        return 'New booking request';
    }

    protected function description(): string
    {
        return $this->booking->student->name.' wants to book a session on '.$this->when().'. Please accept or decline within '
            .now()->diffInHours($this->booking->respond_by).' hours.';
    }
}
