<?php

namespace Modules\TutorBooking\Policies;

use App\Models\User;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;

/**
 * Who may see and act on a booking: its student, its tutor, and admins.
 */
class BookingPolicy
{
    public function view(User $user, Booking $booking): bool
    {
        return $user->role === 'admin' || $booking->isStudent($user) || $booking->isTutor($user);
    }

    /**
     * The student may pay for or release their own unpaid hold.
     */
    public function pay(User $user, Booking $booking): bool
    {
        return $booking->isStudent($user);
    }

    public function cancel(User $user, Booking $booking): bool
    {
        return ! $booking->status->isFinal() && $this->view($user, $booking);
    }

    /**
     * Only the tutor decides on a request.
     */
    public function respondToRequest(User $user, Booking $booking): bool
    {
        return $booking->isTutor($user) && $booking->status === BookingStatus::PendingApproval;
    }

    public function reschedule(User $user, Booking $booking): bool
    {
        return $booking->isTutor($user) && $booking->status === BookingStatus::Confirmed;
    }

    public function answerReschedule(User $user, Booking $booking): bool
    {
        return $booking->isStudent($user);
    }

    public function join(User $user, Booking $booking): bool
    {
        return $booking->status === BookingStatus::Confirmed && ($booking->isStudent($user) || $booking->isTutor($user));
    }

    public function review(User $user, Booking $booking): bool
    {
        return $booking->isStudent($user)
            && $booking->status === BookingStatus::Completed
            && ! $booking->review()->exists();
    }
}
