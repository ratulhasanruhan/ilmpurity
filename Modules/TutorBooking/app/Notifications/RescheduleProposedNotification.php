<?php

namespace Modules\TutorBooking\Notifications;

use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\RescheduleRequest;

class RescheduleProposedNotification extends BookingNotification
{
    public function __construct(Booking $booking, private readonly RescheduleRequest $request)
    {
        parent::__construct($booking);
    }

    protected function title(): string
    {
        return 'New time proposed for your session';
    }

    protected function description(): string
    {
        return $this->booking->profile->user->name.' asked to move your session from '.$this->when().' to '
            .$this->request->new_starts_at->utc()->format('D j M Y, H:i').' UTC. Please accept or decline.';
    }
}
