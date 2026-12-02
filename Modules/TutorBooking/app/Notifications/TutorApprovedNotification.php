<?php

namespace Modules\TutorBooking\Notifications;

use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Modules\TutorBooking\Models\TutorProfile;

class TutorApprovedNotification extends Notification
{
    public function __construct(private readonly TutorProfile $profile) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('You are now a tutor')
            ->greeting('Welcome aboard, '.$notifiable->name.'!')
            ->line('Your tutor profile has been approved and students can now find and book you.')
            ->action('View your profile', route('tutoring.tutors.show', $this->profile->slug));
    }

    /**
     * @return array<string, string>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Your tutor profile is approved',
            'description' => 'Students can now find and book you.',
            'url' => route('tutoring.tutors.show', $this->profile->slug, false),
        ];
    }
}
