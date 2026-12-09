<?php

namespace Modules\TutorBooking\Http\Controllers\Tutor;

use App\Http\Controllers\Controller;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\CredentialType;
use Modules\TutorBooking\Enums\ProficiencyLevel;
use Modules\TutorBooking\Enums\TeachingStyle;
use Modules\TutorBooking\Http\Requests\UpdateProfileSectionRequest;
use Modules\TutorBooking\Models\SubjectCategory;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Services\TutorProfileService;

/**
 * A person's own tutor profile: the application wizard for students and the
 * profile editor for approved tutors share these endpoints.
 */
class ProfileController extends Controller
{
    public function __construct(
        private readonly TutorProfileService $profiles,
        private readonly TutoringSettings $settings,
    ) {}

    public function edit(Request $request): Response
    {
        $user = $request->user();
        $profile = $this->profiles->profileFor($user)->load(['subjects', 'credentials', 'availabilityRules', 'availabilityExceptions']);

        // Students apply from the public site; instructors and admins from the dashboard.
        $page = $user->role === 'student' ? 'TutorBooking/tutor/apply' : 'TutorBooking/tutor/profile';

        return Inertia::render($page, [
            'profile' => $this->editable($profile),
            'status' => $profile->status->value,
            'rejectionReason' => $profile->rejection_reason,
            'slug' => $profile->slug,
            'completeness' => $this->profiles->completeness($profile),
            'applicationsOpen' => (bool) $this->settings->get('tutors.applications_open', true),
            'options' => [
                'teachingStyles' => array_map(fn (TeachingStyle $style) => ['value' => $style->value, 'label' => $style->label()], TeachingStyle::cases()),
                'levels' => ProficiencyLevel::values(),
                'credentialTypes' => CredentialType::values(),
                'durations' => $this->settings->durations(),
                'subjectGroups' => SubjectCategory::query()->active()->ordered()
                    ->with(['subjects' => fn ($query) => $query->active()])
                    ->get()
                    ->map(fn (SubjectCategory $category) => [
                        'name' => $category->name,
                        'subjects' => $category->subjects->map(fn ($subject) => ['id' => $subject->id, 'name' => $subject->name])->all(),
                    ])
                    ->filter(fn (array $group) => $group['subjects'] !== [])
                    ->values()
                    ->all(),
            ],
        ]);
    }

    public function update(UpdateProfileSectionRequest $request, string $section): RedirectResponse
    {
        $profile = $this->profiles->profileFor($request->user());

        if (! $profile->isEditable()) {
            return back()->with('error', 'Your profile is waiting for review and cannot be edited right now.');
        }

        try {
            $this->profiles->saveSection($profile, $section, $request->validated());
        } catch (ValidationException $exception) {
            return back()->withErrors($exception->errors());
        }

        return back()->with('success', 'Saved.');
    }

    public function submit(Request $request): RedirectResponse
    {
        try {
            $this->profiles->submit($this->profiles->profileFor($request->user()));
        } catch (ValidationException $exception) {
            return back()->with('error', collect($exception->errors())->flatten()->first());
        }

        return back()->with('success', 'Your application has been sent for review.');
    }

    /**
     * The profile as the editor needs it: amounts in major units, times as "H:i".
     *
     * @return array<string, mixed>
     */
    private function editable(TutorProfile $profile): array
    {
        $today = CarbonImmutable::now($profile->timezone)->toDateString();

        return [
            'headline' => $profile->headline ?? '',
            'bio' => $profile->bio ?? '',
            'country' => $profile->country ?? '',
            'city' => $profile->city ?? '',
            'timezone' => $profile->timezone,
            'languages' => $profile->languages ?? [],
            'teaching_style' => $profile->teaching_style?->value,
            'best_for' => $profile->best_for ?? [],
            'experience_years' => $profile->experience_years,
            'intro_video_url' => $profile->intro_video_url ?? '',
            'social_links' => $profile->social_links ?? [],
            'hourly_rate' => $profile->hourly_rate_minor > 0 ? $profile->hourly_rate_minor / 100 : '',
            'trial_rate' => $profile->trial_rate_minor !== null ? $profile->trial_rate_minor / 100 : '',
            'subjects' => $profile->subjects->map(fn ($subject) => [
                'subject_id' => $subject->id,
                'level' => $subject->pivot->level,
                'rate' => $subject->pivot->rate_override_minor !== null ? $subject->pivot->rate_override_minor / 100 : '',
            ])->values()->all(),
            'credentials' => $profile->credentials->map(fn ($credential) => [
                'type' => $credential->type->value,
                'title' => $credential->title,
                'institution' => $credential->institution ?? '',
                'year_from' => $credential->year_from,
                'year_to' => $credential->year_to,
                'description' => $credential->description ?? '',
            ])->values()->all(),
            'rules' => $profile->availabilityRules->map(fn ($rule) => [
                'weekday' => $rule->weekday,
                'starts_at' => substr($rule->starts_at, 0, 5),
                'ends_at' => substr($rule->ends_at, 0, 5),
            ])->values()->all(),
            'exceptions' => $profile->availabilityExceptions
                ->filter(fn ($exception) => $exception->date->toDateString() >= $today)
                ->map(fn ($exception) => [
                    'date' => $exception->date->toDateString(),
                    'kind' => $exception->kind->value,
                    'starts_at' => $exception->starts_at ? substr($exception->starts_at, 0, 5) : '',
                    'ends_at' => $exception->ends_at ? substr($exception->ends_at, 0, 5) : '',
                    'note' => $exception->note ?? '',
                ])->values()->all(),
        ];
    }
}
