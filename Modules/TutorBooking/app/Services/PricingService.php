<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Support\Quote;

/**
 * Prices a session for a student.
 *
 * The tutor's hourly rate (or their own rate for the subject) scaled to the
 * session length gives the list price, which is what the session is worth to
 * the tutor. A student can pay less than that: a tutor's trial price on the
 * first session with them, or nothing at all on their very first session when
 * the admin enabled it. The tutor is paid the list price either way.
 */
class PricingService
{
    /**
     * Statuses that mean a student has really booked: paid, or waiting on the tutor.
     */
    private const COUNTED = [BookingStatus::PendingApproval, BookingStatus::Confirmed, BookingStatus::Completed];

    public function __construct(private readonly TutoringSettings $settings) {}

    public function currency(): string
    {
        return strtoupper((string) (app('system')?->fields['selling_currency'] ?? 'USD'));
    }

    public function quote(TutorProfile $profile, int $duration, ?Subject $subject, User $student): Quote
    {
        $rate = $this->rateFor($profile, $subject);
        $list = (int) round($rate * $duration / 60);
        $price = $list;
        $isTrial = false;
        $isFreeFirst = false;

        if ($this->settings->get('money.free_first_session', false) && ! $this->hasBooked($student)) {
            $price = 0;
            $isFreeFirst = true;
        } elseif ($this->isTrialSession($profile, $duration, $student)) {
            $price = min($list, (int) $profile->trial_rate_minor);
            $isTrial = true;
        }

        return new Quote($duration, $rate, $list, $price, $isTrial, $isFreeFirst, $this->currency());
    }

    /**
     * The hourly rate in minor units: the tutor's own rate for the subject, or their general rate.
     */
    public function rateFor(TutorProfile $profile, ?Subject $subject): int
    {
        if ($subject !== null) {
            $override = $profile->subjects->firstWhere('id', $subject->id)?->pivot->rate_override_minor
                ?? $profile->subjects()->whereKey($subject->id)->first()?->pivot->rate_override_minor;

            if ($override !== null) {
                return (int) $override;
            }
        }

        return $profile->hourly_rate_minor;
    }

    /**
     * A trial price applies to the shortest session length, and only the first time with this tutor.
     */
    private function isTrialSession(TutorProfile $profile, int $duration, User $student): bool
    {
        if ($profile->trial_rate_minor === null || $duration !== min($this->settings->durations() ?: [$duration])) {
            return false;
        }

        return ! Booking::query()
            ->where('student_id', $student->id)
            ->where('profile_id', $profile->id)
            ->whereIn('status', array_map(fn (BookingStatus $status) => $status->value, self::COUNTED))
            ->exists();
    }

    private function hasBooked(User $student): bool
    {
        return Booking::query()
            ->where('student_id', $student->id)
            ->whereIn('status', array_map(fn (BookingStatus $status) => $status->value, self::COUNTED))
            ->exists();
    }
}
