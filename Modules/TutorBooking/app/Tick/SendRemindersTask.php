<?php

namespace Modules\TutorBooking\Tick;

use Carbon\CarbonImmutable;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Notifications\SessionReminderNotification;
use Modules\TutorBooking\Services\MailConfigurator;

/**
 * Reminds both people 24 hours and 1 hour ahead. Each reminder is claimed
 * with a conditional update first, so two overlapping ticks never send twice.
 * A booking made less than a day ahead skips the 24-hour reminder.
 */
class SendRemindersTask implements TickTask
{
    public function __construct(private readonly MailConfigurator $mail) {}

    public function name(): string
    {
        return 'send-reminders';
    }

    public function run(CarbonImmutable $now): int
    {
        return $this->send('reminded_24h_at', $now->addHour(), $now->addDay(), false, $now)
            + $this->send('reminded_1h_at', $now, $now->addHour(), true, $now);
    }

    private function send(string $column, CarbonImmutable $from, CarbonImmutable $to, bool $soon, CarbonImmutable $now): int
    {
        $sent = 0;

        Booking::query()
            ->with(['student', 'profile.user'])
            ->where('status', BookingStatus::Confirmed->value)
            ->whereNull($column)
            ->where('starts_at', '>', $from)
            ->where('starts_at', '<=', $to)
            ->orderBy('id')
            ->each(function (Booking $booking) use ($column, $soon, $now, &$sent) {
                $claimed = Booking::query()->whereKey($booking->id)->whereNull($column)->update([$column => $now]);

                if ($claimed === 0) {
                    return;
                }

                // Close to the start, the day-ahead reminder would only be noise.
                if ($soon) {
                    Booking::query()->whereKey($booking->id)->whereNull('reminded_24h_at')->update(['reminded_24h_at' => $now]);
                }

                $this->mail->ensureConfigured();
                $booking->student->notify(new SessionReminderNotification($booking, false, $soon));
                $booking->profile->user->notify(new SessionReminderNotification($booking, true, $soon));
                $sent++;
            }, 100);

        return $sent;
    }
}
