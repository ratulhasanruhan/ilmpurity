<?php

namespace Modules\TutorBooking\Meetings;

use Modules\TutorBooking\Contracts\MeetingProvider;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\TutoringSettings;

/**
 * Jitsi Meet needs no account or API keys: a room exists as soon as someone
 * opens its address, so the address itself is the secret.
 */
class JitsiMeetingProvider implements MeetingProvider
{
    public function __construct(private readonly TutoringSettings $settings) {}

    public function name(): string
    {
        return 'jitsi';
    }

    public function roomUrl(Booking $booking): string
    {
        $domain = trim((string) $this->settings->get('sessions.jitsi_domain', 'meet.jit.si'), '/');
        $room = 'tutoring-'.substr(hash_hmac('sha256', $booking->uuid, (string) config('app.key')), 0, 24);

        return "https://{$domain}/{$room}";
    }
}
