<?php

namespace Modules\TutorBooking\Support;

use App\Models\User;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;

/**
 * Shapes a booking for the frontend, from the viewer's point of view.
 */
class BookingPresenter
{
    /**
     * @return array<string, mixed>
     */
    public static function summary(Booking $booking, User $viewer): array
    {
        $isTutor = $booking->isTutor($viewer);
        $other = $isTutor ? $booking->student : $booking->profile->user;

        return [
            'uuid' => $booking->uuid,
            'type' => $booking->type,
            'status' => $booking->status->value,
            'status_label' => $booking->status->label(),
            'role' => $isTutor ? 'tutor' : ($booking->isStudent($viewer) ? 'student' : 'admin'),
            'with' => ['name' => $other->name, 'photo' => $other->photo],
            'tutor_slug' => $booking->profile->slug,
            'subject' => $booking->subject?->name,
            'group_session' => $booking->groupSession ? [
                'uuid' => $booking->groupSession->uuid,
                'title' => $booking->groupSession->title,
                'status' => $booking->groupSession->status->value,
            ] : null,
            'starts_at' => $booking->starts_at->utc()->toIso8601ZuluString(),
            'ends_at' => $booking->ends_at->utc()->toIso8601ZuluString(),
            'duration_min' => $booking->duration_min,
            'price' => $booking->price(),
            'list_price' => $booking->list_price_minor / 100,
            'currency' => $booking->currency,
            'is_trial' => $booking->is_trial,
            'is_free_first' => $booking->is_free_first,
            'hold_expires_at' => $booking->status === BookingStatus::Held ? $booking->hold_expires_at?->utc()->toIso8601ZuluString() : null,
            'respond_by' => $booking->respond_by?->utc()->toIso8601ZuluString(),
        ];
    }

    /**
     * Readable text for the reason code stored on a history entry.
     */
    public static function reasonLabel(?string $reason): ?string
    {
        if ($reason === null || $reason === '') {
            return null;
        }

        return match ($reason) {
            'created' => 'Time reserved',
            'paid' => 'Payment received',
            'accepted' => 'Accepted by the tutor',
            'cancelled' => 'Cancelled',
            'rescheduled' => 'Moved to a new time',
            'hold_expired' => 'Payment not completed in time',
            'hold_expired_after_payment' => 'Time taken before payment arrived',
            'tutor_did_not_respond' => 'The tutor did not respond in time',
            'session_completed' => 'Session held',
            'tutor_no_show' => 'The tutor did not join',
            default => ucfirst(str_replace('_', ' ', $reason)),
        };
    }
}
