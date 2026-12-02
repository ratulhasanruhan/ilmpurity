<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\TutorApplicationSubmittedNotification;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Services\TutorProfileService;

uses(RefreshDatabase::class);

/**
 * Fill a profile with everything required to submit.
 */
function completeProfile(TutorProfile $profile): TutorProfile
{
    $service = app(TutorProfileService::class);
    $subject = Subject::factory()->create();

    $service->saveSection($profile, 'basics', [
        'headline' => 'Patient maths tutor', 'bio' => str_repeat('Experienced teacher. ', 5), 'country' => 'Bangladesh',
        'city' => 'Dhaka', 'timezone' => 'Asia/Dhaka', 'languages' => ['English', 'Bangla'],
    ]);
    $service->saveSection($profile, 'subjects', [
        'hourly_rate' => 25.5, 'trial_rate' => 10, 'subjects' => [['subject_id' => $subject->id, 'level' => 'expert']],
    ]);
    $service->saveSection($profile, 'availability', [
        'rules' => [['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '12:00']],
    ]);

    return $profile->refresh();
}

beforeEach(function () {
    $this->user = User::factory()->create(['name' => 'Ada Lovelace', 'role' => 'student']);
    $this->service = app(TutorProfileService::class);
});

it('creates one draft profile per user with a unique slug', function () {
    $first = $this->service->profileFor($this->user);
    $again = $this->service->profileFor($this->user);
    $other = $this->service->profileFor(User::factory()->create(['name' => 'Ada Lovelace', 'role' => 'student']));

    expect($first->is($again))->toBeTrue()
        ->and($first->status)->toBe(TutorStatus::Draft)
        ->and($first->slug)->toBe('ada-lovelace')
        ->and($other->slug)->toBe('ada-lovelace-2')
        ->and(TutorProfile::count())->toBe(2);
});

it('saves each section and tracks how far the tutor has got', function () {
    $profile = completeProfile($this->service->profileFor($this->user));
    $this->service->saveSection($profile, 'teaching', [
        'teaching_style' => 'structured', 'best_for' => ['IELTS', ' SAT '], 'experience_years' => 7, 'intro_video_url' => 'https://example.com/v',
    ]);
    $this->service->saveSection($profile, 'experience', ['credentials' => [
        ['type' => 'education', 'title' => 'BSc Mathematics', 'institution' => 'DU', 'year_from' => 2012, 'year_to' => 2016],
    ]]);

    $profile = $profile->refresh()->load(['subjects', 'credentials', 'availabilityRules']);

    expect($profile->headline)->toBe('Patient maths tutor')
        ->and($profile->timezone)->toBe('Asia/Dhaka')
        ->and($profile->languages)->toBe(['English', 'Bangla'])
        ->and($profile->hourly_rate_minor)->toBe(2550)
        ->and($profile->trial_rate_minor)->toBe(1000)
        ->and($profile->subjects)->toHaveCount(1)
        ->and($profile->subjects[0]->pivot->level)->toBe('expert')
        ->and($profile->best_for)->toBe(['IELTS', 'SAT'])
        ->and($profile->experience_years)->toBe(7)
        ->and($profile->credentials)->toHaveCount(1)
        ->and($profile->availabilityRules)->toHaveCount(1)
        ->and($profile->onboarding_step)->toBe(6);
});

it('replaces subjects and credentials instead of piling them up', function () {
    $profile = completeProfile($this->service->profileFor($this->user));
    $other = Subject::factory()->create();

    $this->service->saveSection($profile, 'subjects', ['hourly_rate' => 30, 'subjects' => [['subject_id' => $other->id]]]);

    expect($profile->refresh()->subjects->pluck('id')->all())->toBe([$other->id]);
});

it('rejects an unknown section', function () {
    expect(fn () => $this->service->saveSection($this->service->profileFor($this->user), 'secrets', []))
        ->toThrow(ValidationException::class);
});

describe('completeness', function () {
    it('lists what is missing on a new profile', function () {
        $result = $this->service->completeness($this->service->profileFor($this->user));

        expect($result['percent'])->toBe(0)
            ->and(array_keys($result['missing']))->toBe(array_keys(TutorProfileService::REQUIREMENTS));
    });

    it('reaches 100% when everything is filled in', function () {
        $profile = completeProfile($this->service->profileFor($this->user));

        expect($this->service->completeness($profile))->toBe(['percent' => 100, 'missing' => []]);
    });

    it('asks for a long enough bio', function () {
        $profile = completeProfile($this->service->profileFor($this->user));
        $profile->update(['bio' => 'Too short']);

        expect($this->service->completeness($profile->refresh())['missing'])->toHaveKey('bio');
    });
});

describe('submitting', function () {
    it('sends a complete profile for review and tells the admins', function () {
        Notification::fake();
        $admin = User::factory()->create(['role' => 'admin']);
        $profile = completeProfile($this->service->profileFor($this->user));

        $this->service->submit($profile);

        expect($profile->refresh()->status)->toBe(TutorStatus::Pending)
            ->and($profile->submitted_at)->not->toBeNull();

        Notification::assertSentTo($admin, TutorApplicationSubmittedNotification::class);
    });

    it('refuses an incomplete profile and says what is missing', function () {
        $profile = $this->service->profileFor($this->user);

        try {
            $this->service->submit($profile);
        } catch (ValidationException $exception) {
            expect($exception->errors()['profile'][0])->toContain('A headline');
        }

        expect($profile->refresh()->status)->toBe(TutorStatus::Draft);
    });

    it('refuses a second submission while waiting for review', function () {
        $profile = completeProfile($this->service->profileFor($this->user));
        $this->service->submit($profile);

        expect(fn () => $this->service->submit($profile->refresh()))->toThrow(ValidationException::class);
    });

    it('lets a rejected tutor fix the profile and apply again', function () {
        $profile = completeProfile($this->service->profileFor($this->user));
        $profile->update(['status' => TutorStatus::Rejected, 'rejection_reason' => 'Add more detail']);

        $this->service->submit($profile->refresh());

        expect($profile->refresh()->status)->toBe(TutorStatus::Pending)
            ->and($profile->rejection_reason)->toBeNull();
    });

    it('does not take applications while they are closed', function () {
        app(TutoringSettings::class)->update(['tutors' => ['applications_open' => false]]);
        $profile = completeProfile($this->service->profileFor($this->user));

        expect(fn () => $this->service->submit($profile))->toThrow(ValidationException::class);
    });
});
