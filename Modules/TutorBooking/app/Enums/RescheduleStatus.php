<?php

namespace Modules\TutorBooking\Enums;

enum RescheduleStatus: string
{
    case Pending = 'pending';
    case Accepted = 'accepted';
    case Declined = 'declined';
    case Expired = 'expired';
}
