<?php

namespace Modules\TutorBooking\Enums;

enum AvailabilityExceptionKind: string
{
    /** The tutor is unavailable (the whole day, or only the given hours). */
    case Blocked = 'blocked';

    /** The tutor is available at a time the weekly rules do not cover. */
    case Extra = 'extra';
}
