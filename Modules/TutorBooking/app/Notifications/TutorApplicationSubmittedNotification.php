<?php

namespace Modules\TutorBooking\Notifications;

use Illuminate\Notifications\Notification;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * Tells admins a tutor is waiting for review.
 */
class TutorApplicationSubmittedNotification extends Notification
{
    public function __construct(private readonly TutorProfile $profile) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, string>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'New tutor application',
            'description' => $this->profile->user->name.' applied to become a tutor.',
            'url' => route('tutoring.admin.tutors.index', ['status' => 'pending'], false),
        ];
    }
}
