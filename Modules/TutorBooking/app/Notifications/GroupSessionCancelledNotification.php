<?php

namespace Modules\TutorBooking\Notifications;

use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Modules\TutorBooking\Models\GroupSession;

/**
 * The session will not run; paid seats are refunded.
 */
class GroupSessionCancelledNotification extends Notification
{
    public function __construct(private readonly GroupSession $session, private readonly string $reason) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Group session cancelled: '.$this->session->title)
            ->greeting('Hello '.$notifiable->name.',')
            ->line('"'.$this->session->title.'" scheduled for '
                .$this->session->starts_at->utc()->format('D j M Y, H:i').' UTC has been cancelled.')
            ->line($this->reason)
            ->line('If you paid for a seat, your refund is being processed.')
            ->action('Browse other sessions', route('tutoring.group-sessions.index'));
    }

    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Group session cancelled: '.$this->session->title,
            'description' => $this->reason.' Any paid seat is refunded.',
            'url' => route('tutoring.group-sessions.index', [], false),
        ];
    }
}
