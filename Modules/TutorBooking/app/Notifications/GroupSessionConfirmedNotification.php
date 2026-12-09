<?php

namespace Modules\TutorBooking\Notifications;

use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Modules\TutorBooking\Models\GroupSession;

/**
 * The session reached its minimum participants and will run.
 */
class GroupSessionConfirmedNotification extends Notification
{
    public function __construct(private readonly GroupSession $session) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Group session confirmed: '.$this->session->title)
            ->greeting('Hello '.$notifiable->name.',')
            ->line('"'.$this->session->title.'" with '.$this->session->profile->user->name
                .' reached its minimum participants and is confirmed for '
                .$this->session->starts_at->utc()->format('D j M Y, H:i').' UTC.')
            ->action('View the session', route('tutoring.group-sessions.show', $this->session->uuid));
    }

    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Group session confirmed: '.$this->session->title,
            'description' => 'The session reached its minimum participants and will run on '
                .$this->session->starts_at->utc()->format('D j M Y, H:i').' UTC.',
            'url' => route('tutoring.group-sessions.show', $this->session->uuid, false),
        ];
    }
}
