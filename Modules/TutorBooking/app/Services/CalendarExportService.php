<?php

namespace Modules\TutorBooking\Services;

use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;

/**
 * An iCalendar (.ics) file for a booking, so it can go into any calendar app.
 */
class CalendarExportService
{
    public function ics(Booking $booking): string
    {
        $booking->loadMissing(['profile.user', 'student', 'subject']);

        $site = (string) (app('system')?->fields['name'] ?? config('app.name'));
        $summary = 'Tutoring session with '.$booking->profile->user->name
            .($booking->subject ? ' ('.$booking->subject->name.')' : '');
        $url = route('tutoring.bookings.show', $booking->uuid);

        $lines = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//'.$this->escape($site).'//Tutoring//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'BEGIN:VEVENT',
            'UID:'.$booking->uuid.'@'.parse_url(config('app.url'), PHP_URL_HOST),
            'DTSTAMP:'.now()->utc()->format('Ymd\THis\Z'),
            'DTSTART:'.$booking->starts_at->utc()->format('Ymd\THis\Z'),
            'DTEND:'.$booking->ends_at->utc()->format('Ymd\THis\Z'),
            'SUMMARY:'.$this->escape($summary),
            'DESCRIPTION:'.$this->escape("Manage this booking: {$url}"),
            'URL:'.$url,
            'STATUS:'.($booking->status === BookingStatus::Confirmed ? 'CONFIRMED' : 'TENTATIVE'),
            'END:VEVENT',
            'END:VCALENDAR',
        ];

        return implode("\r\n", array_map($this->fold(...), $lines))."\r\n";
    }

    private function escape(string $text): string
    {
        return str_replace(['\\', ';', ',', "\r\n", "\n"], ['\\\\', '\;', '\\,', '\\n', '\\n'], $text);
    }

    /**
     * Lines longer than 75 octets continue on the next line, indented by a space.
     */
    private function fold(string $line): string
    {
        if (strlen($line) <= 75) {
            return $line;
        }

        $parts = [];

        while (strlen($line) > 75) {
            $cut = 75;

            // Never split a multi-byte character.
            while ($cut > 0 && (ord($line[$cut]) & 0xC0) === 0x80) {
                $cut--;
            }

            $parts[] = substr($line, 0, $cut);
            $line = ' '.substr($line, $cut);
        }

        $parts[] = $line;

        return implode("\r\n", $parts);
    }
}
