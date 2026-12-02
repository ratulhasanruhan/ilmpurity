<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Recording;

/**
 * Session recordings, shared as links. Nothing is attached unless the student
 * agreed beforehand, and only the two participants can see it.
 */
class RecordingService
{
    public function __construct(private readonly TutoringSettings $settings) {}

    public function enabled(): bool
    {
        return (bool) $this->settings->get('recordings.enabled', true);
    }

    /**
     * @throws BookingException
     */
    public function setConsent(Booking $booking, User $student, bool $allowed): Booking
    {
        if (! $booking->isStudent($student)) {
            throw new BookingException('Only the student can decide about recording.');
        }

        if (! $this->enabled()) {
            throw new BookingException('Recording is not available.');
        }

        if (! in_array($booking->status, [BookingStatus::PendingApproval, BookingStatus::Confirmed], true) || $booking->starts_at->isPast()) {
            throw new BookingException('Recording can only be agreed before the session starts.');
        }

        $booking->update(['recording_consent_at' => $allowed ? now() : null]);

        return $booking;
    }

    /**
     * @throws BookingException
     */
    public function add(Booking $booking, User $tutor, string $url): Recording
    {
        if (! $booking->isTutor($tutor)) {
            throw new BookingException('Only the tutor can add a recording.');
        }

        if (! $this->enabled()) {
            throw new BookingException('Recording is not available.');
        }

        if ($booking->recording_consent_at === null) {
            throw new BookingException('The student did not agree to a recording.');
        }

        if ($booking->status !== BookingStatus::Completed) {
            throw new BookingException('Add the recording after the session is completed.');
        }

        $host = strtolower((string) parse_url($url, PHP_URL_HOST));

        if (! str_starts_with($url, 'https://') || $host === '') {
            throw new BookingException('Enter a secure link starting with https://.');
        }

        $isYoutube = in_array(preg_replace('/^www\./', '', $host), ['youtube.com', 'youtu.be', 'm.youtube.com'], true);

        return Recording::create([
            'booking_id' => $booking->id,
            'added_by' => $tutor->id,
            'source' => $isYoutube ? 'youtube' : 'link',
            'url' => $url,
        ]);
    }

    /**
     * @throws BookingException
     */
    public function remove(Recording $recording, User $tutor): void
    {
        if (! $recording->booking->isTutor($tutor)) {
            throw new BookingException('Only the tutor can remove a recording.');
        }

        $recording->delete();
    }
}
