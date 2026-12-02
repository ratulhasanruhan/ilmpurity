<?php

namespace Modules\TutorBooking\Notifications;

use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Modules\TutorBooking\Models\Booking;

/**
 * Shared shape of every booking notification: an in-app entry and an email
 * with a link to the booking.
 */
abstract class BookingNotification extends Notification
{
    public function __construct(protected readonly Booking $booking) {}

    abstract protected function title(): string;

    abstract protected function description(): string;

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
            ->subject($this->title())
            ->greeting('Hello '.$notifiable->name.',')
            ->line($this->description())
            ->action('View the booking', route('tutoring.bookings.show', $this->booking->uuid));
    }

    /**
     * @return array<string, string>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => $this->title(),
            'description' => $this->description(),
            'url' => route('tutoring.bookings.show', $this->booking->uuid, false),
        ];
    }

    protected function when(): string
    {
        return $this->booking->starts_at->utc()->format('D j M Y, H:i').' UTC';
    }
}
