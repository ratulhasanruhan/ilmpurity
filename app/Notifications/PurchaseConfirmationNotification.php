<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * Tells the buyer their payment succeeded — sent for every item type that
 * flows through PaymentService::coursesBuy (courses, exams, products/books,
 * and module-registered payables).
 */
class PurchaseConfirmationNotification extends Notification
{
    use Queueable;

    public function __construct(
        private string $itemName,
        private string $invoice,
        private string $transactionId,
        private float $amount,
        private string $paymentMethod,
    ) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $currency = app('system')->fields['selling_currency'] ?? 'BDT';

        return (new MailMessage)
            ->subject('Purchase confirmed — '.$this->itemName)
            ->greeting('Hello '.$notifiable->name.',')
            ->line('Thank you for your purchase. Your payment was received successfully.')
            ->line('Item: '.$this->itemName)
            ->line('Invoice: '.$this->invoice.' · Transaction: '.$this->transactionId)
            ->line('Total paid: '.$this->amount.' '.$currency.' via '.ucfirst($this->paymentMethod))
            ->action('View in your account', url(route('student.index', ['tab' => 'courses'], false)));
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Purchase confirmed',
            'body' => $this->itemName,
            'url' => route('student.index', ['tab' => 'courses'], false),
        ];
    }
}
