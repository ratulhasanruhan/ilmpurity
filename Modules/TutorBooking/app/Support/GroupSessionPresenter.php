<?php

namespace Modules\TutorBooking\Support;

use App\Models\User;
use Modules\TutorBooking\Models\GroupSession;

/**
 * Shapes a group session for the frontend.
 */
class GroupSessionPresenter
{
    /**
     * @return array<string, mixed>
     */
    public static function card(GroupSession $session): array
    {
        $paid = $session->paidSeats();

        return [
            'uuid' => $session->uuid,
            'title' => $session->title,
            'status' => $session->status->value,
            'status_label' => $session->status->label(),
            'tutor' => [
                'name' => $session->profile->user->name,
                'photo' => $session->profile->user->photo,
                'slug' => $session->profile->slug,
            ],
            'subject' => $session->subject?->name,
            'starts_at' => $session->starts_at->utc()->toIso8601ZuluString(),
            'duration_min' => $session->duration_min,
            'delivery' => $session->delivery,
            'location' => $session->location,
            'price' => $session->price_minor / 100,
            'currency' => $session->currency,
            'seats_paid' => $paid,
            'seats_total' => $session->max_participants,
            'min_participants' => $session->min_participants,
            'seats_left' => max(0, $session->max_participants - $session->blockingSeats()),
            'booking_deadline' => $session->booking_deadline->utc()->toIso8601ZuluString(),
            'bookable' => $session->isBookable(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function detail(GroupSession $session, ?User $viewer = null): array
    {
        $myBooking = null;

        if ($viewer !== null) {
            $myBooking = $session->bookings()
                ->where('student_id', $viewer->id)
                ->latest('id')
                ->get()
                ->first(fn ($booking) => ! $booking->status->isFinal() || $booking->status->value === 'completed');
        }

        return [
            ...self::card($session),
            'description' => $session->description,
            'cancel_reason' => $session->cancel_reason,
            'my_booking_uuid' => $myBooking?->uuid,
            'meeting_url' => $myBooking !== null && $session->isOnline() ? $session->meeting_url : null,
            'bookable' => $session->isBookable() && $myBooking === null,
        ];
    }
}
