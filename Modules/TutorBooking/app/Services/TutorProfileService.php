<?php

namespace Modules\TutorBooking\Services;

use App\Models\Instructor;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\TutorApplicationSubmittedNotification;

/**
 * Creates, fills in and submits a tutor's profile.
 *
 * Saving a section never changes the review status; only submit() moves a
 * profile to "pending". An approved tutor keeps editing the live profile.
 */
class TutorProfileService
{
    /**
     * What a profile needs before it can be submitted, with a label for the
     * checklist. The key is also the field the editor should focus.
     *
     * @var array<string, string>
     */
    public const REQUIREMENTS = [
        'headline' => 'A headline',
        'bio' => 'A bio of at least 50 characters',
        'country' => 'Your country',
        'languages' => 'At least one language you teach in',
        'subjects' => 'At least one subject',
        'hourly_rate' => 'An hourly rate',
        'availability' => 'Weekly hours students can book',
    ];

    public function __construct(
        private readonly AvailabilityService $availability,
        private readonly TutoringSettings $settings,
    ) {}

    public function profileFor(User $user): TutorProfile
    {
        return TutorProfile::query()->where('user_id', $user->id)->first()
            ?? TutorProfile::create([
                'user_id' => $user->id,
                'slug' => TutorProfile::uniqueSlug($user->name),
                'status' => TutorStatus::Draft,
            ]);
    }

    /**
     * Keep a tutor profile in lock-step with an instructor profile: one
     * identity, one face. Approved instructors get an approved profile
     * automatically — no separate tutor application. Called from
     * InstructorService on create/approve/update.
     */
    public function provisionFromInstructor(Instructor $instructor): ?TutorProfile
    {
        $user = $instructor->user;

        if (! $user) {
            return null;
        }

        $profile = TutorProfile::query()->where('user_id', $user->id)->first();

        if (! $profile) {
            $profile = TutorProfile::create([
                'user_id' => $user->id,
                'slug' => TutorProfile::uniqueSlug($user->name),
                'status' => TutorStatus::Draft,
            ]);
        }

        $attributes = [
            'instructor_id' => $instructor->id,
            'bio' => $instructor->biography ?: $profile->bio,
            'headline' => $profile->headline ?: ($instructor->designation ?: 'Instructor'),
            'social_links' => $user->social_links ? $this->normalizeSocialLinks($user->social_links) : $profile->social_links,
        ];

        if ($instructor->status === 'approved' && ! $profile->isApproved()) {
            $attributes['status'] = TutorStatus::Approved;
            $attributes['approved_at'] = $profile->approved_at ?? now();
        }

        $profile->update($attributes);

        return $profile;
    }

    /**
     * user.social_links is a JSON string of {host, profile_link} entries; the
     * tutor profile stores a {host => url} map.
     *
     * @return array<string, string>
     */
    private function normalizeSocialLinks(mixed $links): array
    {
        if (is_string($links)) {
            $links = json_decode($links, true) ?: [];
        }

        return collect(is_array($links) ? $links : [])
            ->filter(fn ($link) => is_array($link) && ! empty($link['host']) && ! empty($link['profile_link']))
            ->mapWithKeys(fn ($link) => [(string) $link['host'] => (string) $link['profile_link']])
            ->all();
    }

    /**
     * Save one section of the editor. Unknown sections are rejected.
     *
     * @param  array<string, mixed>  $data  Already validated by the matching form request
     */
    public function saveSection(TutorProfile $profile, string $section, array $data): TutorProfile
    {
        DB::transaction(function () use ($profile, $section, $data) {
            match ($section) {
                'basics' => $this->saveBasics($profile, $data),
                'teaching' => $this->saveTeaching($profile, $data),
                'subjects' => $this->saveSubjects($profile, $data),
                'experience' => $this->saveExperience($profile, $data),
                'availability' => $this->saveAvailability($profile, $data),
                default => throw ValidationException::withMessages(['section' => 'Unknown profile section.']),
            };

            $reached = ['basics' => 2, 'teaching' => 3, 'subjects' => 4, 'experience' => 5, 'availability' => 6][$section];
            $profile->update(['onboarding_step' => max($profile->onboarding_step, $reached)]);
        });

        return $profile->refresh();
    }

    /**
     * Requirements met, as a percentage, and what is still missing.
     *
     * @return array{percent: int, missing: array<string, string>}
     */
    public function completeness(TutorProfile $profile): array
    {
        $profile->loadMissing(['subjects', 'availabilityRules']);

        $met = [
            'headline' => filled($profile->headline),
            'bio' => mb_strlen(trim((string) $profile->bio)) >= 50,
            'country' => filled($profile->country),
            'languages' => ! empty($profile->languages),
            'subjects' => $profile->subjects->isNotEmpty(),
            'hourly_rate' => $profile->hourly_rate_minor > 0,
            'availability' => $profile->availabilityRules->isNotEmpty(),
        ];

        $missing = array_diff_key(self::REQUIREMENTS, array_filter($met));

        return [
            'percent' => (int) round((count($met) - count($missing)) / count($met) * 100),
            'missing' => $missing,
        ];
    }

    /**
     * Send the profile for review.
     *
     * @throws ValidationException
     */
    public function submit(TutorProfile $profile): TutorProfile
    {
        if (! $this->settings->get('tutors.applications_open', true) && ! $profile->isApproved()) {
            throw ValidationException::withMessages(['profile' => 'Tutor applications are closed at the moment.']);
        }

        if ($profile->status === TutorStatus::Pending) {
            throw ValidationException::withMessages(['profile' => 'Your profile is already waiting for review.']);
        }

        if (in_array($profile->status, [TutorStatus::Approved, TutorStatus::Suspended], true)) {
            throw ValidationException::withMessages(['profile' => 'This profile has already been reviewed.']);
        }

        $missing = $this->completeness($profile)['missing'];

        if ($missing !== []) {
            throw ValidationException::withMessages(['profile' => 'Please complete your profile first: '.implode(', ', $missing).'.']);
        }

        $profile->update([
            'status' => TutorStatus::Pending,
            'submitted_at' => now(),
            'rejection_reason' => null,
        ]);

        Notification::send(User::query()->where('role', 'admin')->get(), new TutorApplicationSubmittedNotification($profile->load('user')));

        return $profile;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function saveBasics(TutorProfile $profile, array $data): void
    {
        $socialLinks = collect($data['social_links'] ?? [])->filter()->all();

        $profile->update([
            'headline' => $data['headline'],
            'bio' => $data['bio'],
            'country' => $data['country'],
            'city' => $data['city'] ?? null,
            'timezone' => $data['timezone'],
            'languages' => array_values(array_unique(array_map('trim', $data['languages']))),
            'social_links' => $socialLinks,
        ]);

        // Same identity in both places: tutor edits flow back to the
        // instructor/user records.
        $profile->instructor?->update(['biography' => $data['bio']]);
        $profile->user->update([
            'social_links' => collect($socialLinks)
                ->map(fn ($url, $host) => ['host' => $host, 'profile_link' => $url])
                ->values()
                ->all(),
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function saveTeaching(TutorProfile $profile, array $data): void
    {
        $profile->update([
            'teaching_style' => $data['teaching_style'] ?? null,
            'best_for' => array_values(array_filter(array_map('trim', $data['best_for'] ?? []))),
            'experience_years' => (int) $data['experience_years'],
            'intro_video_url' => $data['intro_video_url'] ?? null,
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function saveSubjects(TutorProfile $profile, array $data): void
    {
        $hourly = $this->toMinor($data['hourly_rate']);
        $trial = isset($data['trial_rate']) && $data['trial_rate'] !== '' ? $this->toMinor($data['trial_rate']) : null;

        $profile->update(['hourly_rate_minor' => $hourly, 'trial_rate_minor' => $trial]);

        $sync = [];

        foreach ($data['subjects'] as $subject) {
            $sync[(int) $subject['subject_id']] = [
                'level' => $subject['level'] ?? null,
                'rate_override_minor' => isset($subject['rate']) && $subject['rate'] !== '' ? $this->toMinor($subject['rate']) : null,
            ];
        }

        $profile->subjects()->sync($sync);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function saveExperience(TutorProfile $profile, array $data): void
    {
        $profile->credentials()->delete();
        $profile->credentials()->createMany(array_map(fn (array $credential) => [
            'type' => $credential['type'],
            'title' => $credential['title'],
            'institution' => $credential['institution'] ?? null,
            'year_from' => $credential['year_from'] ?? null,
            'year_to' => $credential['year_to'] ?? null,
            'description' => $credential['description'] ?? null,
        ], $data['credentials'] ?? []));
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function saveAvailability(TutorProfile $profile, array $data): void
    {
        $this->availability->replaceWeeklyRules($profile, $data['rules'] ?? []);
        $this->availability->replaceExceptions($profile, $data['exceptions'] ?? []);
    }

    /**
     * A decimal amount in the platform currency to integer minor units.
     */
    private function toMinor(float|int|string $amount): int
    {
        return (int) round(((float) $amount) * 100);
    }
}
