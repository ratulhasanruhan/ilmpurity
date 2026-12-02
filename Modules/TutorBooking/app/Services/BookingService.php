<?php

namespace Modules\TutorBooking\Services;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\BookingEvent;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Support\Slot;

/**
 * Starts a booking: reserves a slot for a student while they pay.
 */
class BookingService
{
    /** How many unpaid holds one student may keep at once. */
    public const MAX_ACTIVE_HOLDS = 3;

    public function __construct(
        private readonly SlotService $slots,
        private readonly PricingService $pricing,
        private readonly TutoringSettings $settings,
    ) {}

    /**
     * Reserve a slot. The result is a "held" booking that blocks the slot for
     * the hold time; it becomes real once it is paid.
     *
     * @throws BookingException
     */
    public function start(User $student, TutorProfile $profile, CarbonImmutable $startsAt, int $duration, ?int $subjectId = null, ?string $notes = null): Booking
    {
        if (! $profile->isApproved()) {
            throw new BookingException('This tutor is not taking bookings right now.');
        }

        if ($profile->user_id === $student->id) {
            throw new BookingException('You cannot book a session with yourself.');
        }

        if (! in_array($duration, $this->settings->durations(), true)) {
            throw new BookingException('That session length is not offered.');
        }

        $subject = $this->resolveSubject($profile, $subjectId);
        $startsAt = $startsAt->utc();

        return DB::transaction(function () use ($student, $profile, $startsAt, $duration, $subject, $notes) {
            // Serialise every booking attempt for this tutor, so two students
            // can never both take the same slot.
            $locked = TutorProfile::query()
                ->whereKey($profile->id)
                ->lockForUpdate()
                ->with(['availabilityRules', 'availabilityExceptions', 'subjects'])
                ->firstOrFail();

            if ($existing = $this->existingHold($student, $locked, $startsAt, $duration)) {
                return $existing;
            }

            $slot = collect($this->slots->between($locked, $startsAt, $startsAt->addSecond(), $duration))
                ->first(fn (Slot $candidate) => $candidate->start->equalTo($startsAt));

            if ($slot === null) {
                throw new BookingException('That time is no longer available. Please pick another.');
            }

            $this->assertStudentIsFree($student, $slot->start, $slot->end);
            $this->assertHoldLimit($student);

            $quote = $this->pricing->quote($locked, $duration, $subject, $student);

            $booking = Booking::create([
                'student_id' => $student->id,
                'profile_id' => $locked->id,
                'subject_id' => $subject?->id,
                'type' => 'single',
                'status' => BookingStatus::Held,
                'starts_at' => $slot->start,
                'ends_at' => $slot->end,
                'duration_min' => $duration,
                'list_price_minor' => $quote->listPriceMinor,
                'price_minor' => $quote->priceMinor,
                'currency' => $quote->currency,
                'is_trial' => $quote->isTrial,
                'is_free_first' => $quote->isFreeFirst,
                'approval_mode' => ($locked->booking_mode ?: $this->settings->approvalMode()->value),
                'hold_expires_at' => now()->addMinutes($this->settings->holdMinutes()),
                'student_notes' => $notes,
            ]);

            BookingEvent::create([
                'booking_id' => $booking->id,
                'from_status' => null,
                'to_status' => BookingStatus::Held->value,
                'actor_id' => $student->id,
                'actor_type' => 'student',
                'reason' => 'created',
            ]);

            return $booking;
        });
    }

    /**
     * @throws BookingException
     */
    private function resolveSubject(TutorProfile $profile, ?int $subjectId): ?Subject
    {
        $subjects = $profile->subjects()->get();

        if ($subjects->isEmpty()) {
            return null;
        }

        if ($subjectId === null && $subjects->count() === 1) {
            return $subjects->first();
        }

        $subject = $subjects->firstWhere('id', $subjectId);

        if ($subject === null) {
            throw new BookingException('Please choose a subject this tutor teaches.');
        }

        return $subject;
    }

    /**
     * Double-clicking "continue" must not create two holds for the same slot.
     */
    private function existingHold(User $student, TutorProfile $profile, CarbonImmutable $startsAt, int $duration): ?Booking
    {
        return Booking::query()
            ->where('student_id', $student->id)
            ->where('profile_id', $profile->id)
            ->where('status', BookingStatus::Held->value)
            ->where('hold_expires_at', '>', now())
            ->where('starts_at', $startsAt)
            ->where('duration_min', $duration)
            ->first();
    }

    /**
     * @throws BookingException
     */
    private function assertStudentIsFree(User $student, CarbonImmutable $start, CarbonImmutable $end, ?int $exceptBookingId = null): void
    {
        $clash = Booking::query()
            ->blocking()
            ->where('student_id', $student->id)
            ->where('starts_at', '<', $end)
            ->where('ends_at', '>', $start)
            ->when($exceptBookingId, fn ($query) => $query->whereKeyNot($exceptBookingId))
            ->exists();

        if ($clash) {
            throw new BookingException('You already have a session at that time.');
        }
    }

    /**
     * @throws BookingException
     */
    private function assertHoldLimit(User $student): void
    {
        $holds = Booking::query()
            ->where('student_id', $student->id)
            ->where('status', BookingStatus::Held->value)
            ->where('hold_expires_at', '>', now())
            ->count();

        if ($holds >= self::MAX_ACTIVE_HOLDS) {
            throw new BookingException('You have several unpaid bookings. Pay for or cancel them before booking another time.');
        }
    }

    /**
     * Whether a student is free during an interval, for rescheduling checks.
     */
    public function studentIsFree(User $student, CarbonImmutable $start, CarbonImmutable $end, ?int $exceptBookingId = null): bool
    {
        try {
            $this->assertStudentIsFree($student, $start, $end, $exceptBookingId);
        } catch (BookingException) {
            return false;
        }

        return true;
    }
}
