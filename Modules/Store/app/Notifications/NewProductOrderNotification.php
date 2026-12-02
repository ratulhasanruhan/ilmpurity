<?php

namespace Modules\Store\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Modules\Store\Models\ProductOrder;

/**
 * Tells the seller a new physical order needs fulfilling.
 */
class NewProductOrderNotification extends Notification
{
    use Queueable;

    public function __construct(private ProductOrder $order) {}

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
            ->subject('New order '.$this->order->order_number)
            ->greeting('Hello '.$notifiable->name.',')
            ->line('You have received a new order for "'.$this->order->product?->title.'".')
            ->line('Order: '.$this->order->order_number.' · Quantity: '.$this->order->quantity)
            ->action('View order', url(route('product-orders.show', $this->order->id, false)));
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'New order '.$this->order->order_number,
            'body' => $this->order->product?->title,
            'url' => route('product-orders.show', $this->order->id, false),
        ];
    }
}
