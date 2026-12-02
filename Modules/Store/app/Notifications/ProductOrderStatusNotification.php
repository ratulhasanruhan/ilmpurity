<?php

namespace Modules\Store\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Modules\Store\Models\ProductOrder;

/**
 * Tells the buyer their order moved to a new status.
 */
class ProductOrderStatusNotification extends Notification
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
            ->subject('Order '.$this->order->order_number.' is '.strtolower($this->order->status->getLabel()))
            ->greeting('Hello '.$notifiable->name.',')
            ->line('Your order '.$this->order->order_number.' for "'.$this->order->product?->title.'" is now '.$this->order->status->getLabel().'.')
            ->action('View my purchases', url(route('product-orders.purchases', [], false)));
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Order '.$this->order->order_number.': '.$this->order->status->getLabel(),
            'body' => $this->order->product?->title,
            'url' => route('product-orders.purchases', [], false),
        ];
    }
}
