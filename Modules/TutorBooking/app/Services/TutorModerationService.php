<?php

namespace Modules\TutorBooking\Services;

use App\Models\Instructor;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\TutorApprovedNotification;
use Modules\TutorBooking\Notifications\TutorRejectedNotification;

/**
 * Admin decisions on tutors: approve, reject, suspend, reinstate, feature.
 *
 * Approving is what makes a person a tutor in the rest of Mentor LMS: the
 * user is linked to an instructor record (created when they have none) and
 * promoted from student to instructor, so payouts and the instructor
 * dashboard work for them without a second application.
 */
class TutorModerationService
{
    /**
     * Statuses each status may move to.
     *
     * @var array<string, array<int, TutorStatus>>
     */
    private const TRANSITIONS = [
        'pending' => [TutorStatus::Approved, TutorStatus::Rejected],
        'approved' => [TutorStatus::Suspended],
        'suspended' => [TutorStatus::Approved],
        'rejected' => [TutorStatus::Approved],
    ];

    public function approve(TutorProfile $profile): TutorProfile
    {
        $this->assertCanMoveTo($profile, TutorStatus::Approved);

        DB::transaction(function () use ($profile) {
            $user = $profile->user;
            $instructor = $user->instructor_id ? Instructor::find($user->instructor_id) : null;

            if (! $instructor) {
                $instructor = Instructor::create([
                    'user_id' => $user->id,
                    'skills' => [],
                    'biography' => (string) $profile->bio,
                    'resume' => '',
                    'designation' => Str::limit((string) $profile->headline, 250, ''),
                    'status' => 'approved',
                ]);

                $user->update(['instructor_id' => $instructor->id]);
            } elseif ($instructor->status !== 'approved') {
                $instructor->update(['status' => 'approved']);
            }

            if ($user->role === 'student') {
                $user->update(['role' => 'instructor']);
            }

            $profile->update([
                'status' => TutorStatus::Approved,
                'instructor_id' => $instructor->id,
                'approved_at' => $profile->approved_at ?? now(),
                'rejection_reason' => null,
            ]);
        });

        $profile->user->notify(new TutorApprovedNotification($profile));

        return $profile->refresh();
    }

    /**
     * @throws ValidationException
     */
    public function reject(TutorProfile $profile, string $reason): TutorProfile
    {
        $this->assertCanMoveTo($profile, TutorStatus::Rejected);

        $profile->update(['status' => TutorStatus::Rejected, 'rejection_reason' => $reason]);

        $profile->user->notify(new TutorRejectedNotification($reason));

        return $profile->refresh();
    }

    public function suspend(TutorProfile $profile): TutorProfile
    {
        $this->assertCanMoveTo($profile, TutorStatus::Suspended);

        $profile->update(['status' => TutorStatus::Suspended]);

        return $profile->refresh();
    }

    public function reinstate(TutorProfile $profile): TutorProfile
    {
        if ($profile->status !== TutorStatus::Suspended) {
            throw ValidationException::withMessages(['status' => 'Only a suspended tutor can be reinstated.']);
        }

        return $this->approve($profile);
    }

    public function setFeatured(TutorProfile $profile, bool $featured, int $days = 30): TutorProfile
    {
        $profile->update(['featured_until' => $featured ? CarbonImmutable::now()->addDays($days) : null]);

        return $profile->refresh();
    }

    public function setVerified(TutorProfile $profile, bool $verified): TutorProfile
    {
        $profile->update(['verified_at' => $verified ? now() : null]);

        return $profile->refresh();
    }

    /**
     * @throws ValidationException
     */
    private function assertCanMoveTo(TutorProfile $profile, TutorStatus $target): void
    {
        $allowed = self::TRANSITIONS[$profile->status->value] ?? [];

        if (! in_array($target, $allowed, true)) {
            throw ValidationException::withMessages([
                'status' => "A {$profile->status->value} tutor cannot be moved to {$target->value}.",
            ]);
        }
    }
}
