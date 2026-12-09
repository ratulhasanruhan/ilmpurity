<?php

namespace Modules\TutorBooking\Listeners;

use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Events\BookingStatusChanged;
use Modules\TutorBooking\Notifications\BookingCancelledNotification;
use Modules\TutorBooking\Notifications\BookingConfirmedNotification;
use Modules\TutorBooking\Notifications\BookingRequestedNotification;
use Modules\TutorBooking\Services\GroupSessionService;
use Modules\TutorBooking\Services\MailConfigurator;

/**
 * Tells the right people about a booking's new status.
 */
class SendBookingNotifications
{
    public function __construct(private readonly MailConfigurator $mail, private readonly GroupSessionService $groupSessions) {}

    public function handle(BookingStatusChanged $event): void
    {
        // A paid group seat may push its session over the minimum.
        $this->groupSessions->syncAfterBookingChange($event->booking);

        $booking = $event->booking->loadMissing(['student', 'profile.user']);
        $tutor = $booking->profile->user;
        $student = $booking->student;

        $this->mail->ensureConfigured();

        match ($event->to) {
            BookingStatus::PendingApproval => $tutor->notify(new BookingRequestedNotification($booking)),
            BookingStatus::Confirmed => $this->confirmed($event, $student, $tutor),
            BookingStatus::Cancelled => $this->cancelled($event, $student, $tutor),
            default => null,
        };
    }

    private function confirmed(BookingStatusChanged $event, mixed $student, mixed $tutor): void
    {
        $booking = $event->booking;

        $student->notify(new BookingConfirmedNotification($booking));

        // When the tutor accepted, they already know; otherwise they learn here.
        if ($event->actorType !== 'tutor') {
            $tutor->notify(new BookingConfirmedNotification($booking, forTutor: true));
        }
    }

    private function cancelled(BookingStatusChanged $event, mixed $student, mixed $tutor): void
    {
        // An unpaid hold that lapsed or was abandoned concerns nobody.
        if ($event->from === BookingStatus::Held && $event->reason !== 'hold_expired_after_payment') {
            return;
        }

        $notification = new BookingCancelledNotification($event->booking, $event->actorType);

        match ($event->actorType) {
            'student' => $tutor->notify($notification),
            'tutor' => $student->notify($notification),
            default => collect([$student, $tutor])->each(fn ($person) => $person->notify($notification)),
        };
    }
}
