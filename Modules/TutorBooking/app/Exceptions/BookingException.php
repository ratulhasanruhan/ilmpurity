<?php

namespace Modules\TutorBooking\Exceptions;

use RuntimeException;

/**
 * A booking rule was broken. The message is written for the person using the
 * site, so controllers can show it as is.
 */
class BookingException extends RuntimeException {}
