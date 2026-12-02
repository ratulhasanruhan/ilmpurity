<?php

namespace Modules\TutorBooking\Notifications;

use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TutorRejectedNotification extends Notification
{
    public function __construct(private readonly string $reason) {}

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
            ->subject('Your tutor application needs changes')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('We could not approve your tutor profile yet.')
            ->line($this->reason)
            ->action('Update your profile', route('tutoring.profile.edit'));
    }

    /**
     * @return array<string, string>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Your tutor application needs changes',
            'description' => $this->reason,
            'url' => route('tutoring.profile.edit', [], false),
        ];
    }
}
