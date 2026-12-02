<?php

namespace Modules\TutorBooking\Notifications;

use Modules\TutorBooking\Models\Booking;

class BookingCancelledNotification extends BookingNotification
{
    public function __construct(Booking $booking, private readonly string $cancelledBy)
    {
        parent::__construct($booking);
    }

    protected function title(): string
    {
        return 'Session cancelled';
    }

    protected function description(): string
    {
        $who = match ($this->cancelledBy) {
            'student' => $this->booking->student->name.' cancelled',
            'tutor' => $this->booking->profile->user->name.' cancelled',
            'admin' => 'An administrator cancelled',
            default => 'We cancelled',
        };

        $text = "{$who} the session planned for ".$this->when().'.';

        if ($this->booking->cancel_reason) {
            $text .= ' Reason: '.$this->booking->cancel_reason;
        }

        if ($this->booking->refund_percent !== null && $this->booking->price_minor > 0) {
            $text .= " {$this->booking->refund_percent}% of the price is refunded.";
        }

        return $text;
    }
}
