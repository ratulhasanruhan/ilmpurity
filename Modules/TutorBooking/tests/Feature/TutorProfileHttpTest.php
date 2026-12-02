<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\TutorApplicationSubmittedNotification;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedRenderableSystem();
    $this->student = User::factory()->create(['name' => 'Grace Hopper', 'role' => 'student']);
});

/**
 * @return array<string, mixed>
 */
function basicsPayload(array $overrides = []): array
{
    return array_merge([
        'headline' => 'Computer science tutor',
        'bio' => str_repeat('I love teaching computing. ', 4),
        'country' => 'Bangladesh',
        'city' => 'Dhaka',
        'timezone' => 'Asia/Dhaka',
        'languages' => ['English'],
    ], $overrides);
}

it('sends guests to log in', function () {
    $this->get(route('tutoring.profile.edit'))->assertRedirect();
    $this->put(route('tutoring.profile.update', 'basics'), basicsPayload())->assertRedirect();
});

it('shows a student the application wizard and creates a draft', function () {
    $this->actingAs($this->student)->get(route('tutoring.profile.edit'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('TutorBooking/tutor/apply', false)
            ->where('status', 'draft')
            ->where('slug', 'grace-hopper')
            ->where('completeness.percent', 0)
            ->has('completeness.missing')
            ->where('applicationsOpen', true)
            ->has('options.teachingStyles')
        );

    expect(TutorProfile::where('user_id', $this->student->id)->exists())->toBeTrue();
});

it('shows instructors and admins the dashboard editor', function (string $role) {
    $user = User::factory()->create(['role' => $role]);

    $this->actingAs($user)->get(route('tutoring.profile.edit'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('TutorBooking/tutor/profile', false));
})->with(['instructor', 'admin']);

describe('saving sections', function () {
    it('saves the basics', function () {
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'basics'), basicsPayload())
            ->assertSessionHasNoErrors()->assertSessionHas('success');

        $profile = TutorProfile::where('user_id', $this->student->id)->first();

        expect($profile->headline)->toBe('Computer science tutor')
            ->and($profile->timezone)->toBe('Asia/Dhaka');
    });

    it('validates the basics', function (array $overrides, string $field) {
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'basics'), basicsPayload($overrides))
            ->assertSessionHasErrors($field);
    })->with([
        'no headline' => [['headline' => ''], 'headline'],
        'short bio' => [['bio' => 'Too short'], 'bio'],
        'made up timezone' => [['timezone' => 'Mars/Olympus'], 'timezone'],
        'no languages' => [['languages' => []], 'languages'],
    ]);

    it('saves teaching details, subjects and rates', function () {
        $subject = Subject::factory()->create();

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'teaching'), [
            'teaching_style' => 'exam_focused', 'experience_years' => 4, 'best_for' => ['SAT'],
        ])->assertSessionHasNoErrors();
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'subjects'), [
            'hourly_rate' => 40, 'trial_rate' => 15, 'subjects' => [['subject_id' => $subject->id, 'level' => 'expert', 'rate' => 55]],
        ])->assertSessionHasNoErrors();

        $profile = TutorProfile::where('user_id', $this->student->id)->first()->load('subjects');

        expect($profile->teaching_style->value)->toBe('exam_focused')
            ->and($profile->hourly_rate_minor)->toBe(4000)
            ->and($profile->subjects[0]->pivot->rate_override_minor)->toBe(5500);
    });

    it('validates subjects and rates', function (array $payload, string $field) {
        $inactive = Subject::factory()->create(['is_active' => false]);
        $valid = Subject::factory()->create();

        $payload = str_replace(['{inactive}', '{valid}'], [$inactive->id, $valid->id], json_encode($payload));

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'subjects'), json_decode($payload, true))
            ->assertSessionHasErrors($field);
    })->with([
        'no subjects' => [['hourly_rate' => 20, 'subjects' => []], 'subjects'],
        'inactive subject' => [['hourly_rate' => 20, 'subjects' => [['subject_id' => '{inactive}']]], 'subjects.0.subject_id'],
        'duplicate subject' => [['hourly_rate' => 20, 'subjects' => [['subject_id' => '{valid}'], ['subject_id' => '{valid}']]], 'subjects.0.subject_id'],
        'free lessons' => [['hourly_rate' => 0, 'subjects' => [['subject_id' => '{valid}']]], 'hourly_rate'],
        'trial dearer than the hour' => [['hourly_rate' => 20, 'trial_rate' => 30, 'subjects' => [['subject_id' => '{valid}']]], 'trial_rate'],
    ]);

    it('saves experience and rejects an end year before the start year', function () {
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'experience'), ['credentials' => [
            ['type' => 'education', 'title' => 'BSc', 'year_from' => 2010, 'year_to' => 2014],
        ]])->assertSessionHasNoErrors();

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'experience'), ['credentials' => [
            ['type' => 'education', 'title' => 'BSc', 'year_from' => 2014, 'year_to' => 2010],
        ]])->assertSessionHasErrors('credentials.0.year_to');
    });

    it('saves availability and surfaces overlaps as field errors', function () {
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'availability'), [
            'rules' => [['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '12:00']],
            'exceptions' => [['date' => now()->addDay()->toDateString(), 'kind' => 'blocked']],
        ])->assertSessionHasNoErrors();

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'availability'), [
            'rules' => [
                ['weekday' => 1, 'starts_at' => '09:00', 'ends_at' => '12:00'],
                ['weekday' => 1, 'starts_at' => '11:00', 'ends_at' => '13:00'],
            ],
        ])->assertSessionHasErrors('rules');

        expect(TutorProfile::where('user_id', $this->student->id)->first()->availabilityRules)->toHaveCount(1);
    });

    it('rejects a section that does not exist', function () {
        $this->actingAs($this->student)->put('/tutoring/profile/secrets', [])->assertNotFound();
    });

    it('locks the profile while it waits for review', function () {
        TutorProfile::factory()->pending()->create(['user_id' => $this->student->id]);

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'basics'), basicsPayload(['headline' => 'Changed']))
            ->assertSessionHas('error');

        expect(TutorProfile::where('user_id', $this->student->id)->first()->headline)->not->toBe('Changed');
    });

    it('lets an approved tutor keep editing the live profile', function () {
        $profile = TutorProfile::factory()->approved()->create(['user_id' => $this->student->id]);

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'basics'), basicsPayload(['headline' => 'Now with a new headline']))
            ->assertSessionHas('success');

        expect($profile->fresh()->headline)->toBe('Now with a new headline')
            ->and($profile->fresh()->status)->toBe(TutorStatus::Approved);
    });
});

describe('submitting', function () {
    it('walks from a blank draft to pending review', function () {
        Notification::fake();
        $admin = User::factory()->create(['role' => 'admin']);
        $subject = Subject::factory()->create();

        $this->actingAs($this->student)->post(route('tutoring.profile.submit'))->assertSessionHas('error');

        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'basics'), basicsPayload());
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'subjects'), ['hourly_rate' => 30, 'subjects' => [['subject_id' => $subject->id]]]);
        $this->actingAs($this->student)->put(route('tutoring.profile.update', 'availability'), ['rules' => [['weekday' => 2, 'starts_at' => '10:00', 'ends_at' => '13:00']]]);

        $this->actingAs($this->student)->post(route('tutoring.profile.submit'))->assertSessionHas('success');

        expect(TutorProfile::where('user_id', $this->student->id)->first()->status)->toBe(TutorStatus::Pending);

        Notification::assertSentTo($admin, TutorApplicationSubmittedNotification::class);
    });
});
