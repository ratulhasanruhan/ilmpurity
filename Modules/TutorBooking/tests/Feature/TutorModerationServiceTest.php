<?php

use App\Models\Instructor;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Notifications\TutorApprovedNotification;
use Modules\TutorBooking\Notifications\TutorRejectedNotification;
use Modules\TutorBooking\Services\TutorModerationService;

uses(RefreshDatabase::class);

beforeEach(function () {
    Notification::fake();
    $this->moderation = app(TutorModerationService::class);
});

it('approves a student: links an instructor record and promotes the role', function () {
    $profile = TutorProfile::factory()->pending()->create(['headline' => 'Physics tutor', 'bio' => 'I teach physics.']);

    $this->moderation->approve($profile);

    $user = $profile->user->fresh();
    $instructor = Instructor::find($user->instructor_id);

    expect($profile->refresh()->status)->toBe(TutorStatus::Approved)
        ->and($profile->approved_at)->not->toBeNull()
        ->and($profile->instructor_id)->toBe($instructor->id)
        ->and($user->role)->toBe('instructor')
        ->and($instructor->status)->toBe('approved')
        ->and($instructor->biography)->toBe('I teach physics.')
        ->and($instructor->designation)->toBe('Physics tutor');

    Notification::assertSentTo($user, TutorApprovedNotification::class);
});

it('reuses the instructor record of someone who already teaches courses', function () {
    $profile = TutorProfile::factory()->pending()->create();
    $existing = Instructor::create([
        'user_id' => $profile->user_id, 'skills' => [], 'biography' => 'Already here', 'resume' => 'cv.pdf',
        'designation' => 'Lecturer', 'status' => 'approved',
    ]);
    $profile->user->update(['instructor_id' => $existing->id, 'role' => 'instructor']);

    $this->moderation->approve($profile->refresh());

    expect(Instructor::count())->toBe(1)
        ->and($profile->refresh()->instructor_id)->toBe($existing->id);
});

it('does not demote or change an admin who becomes a tutor', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    $profile = TutorProfile::factory()->pending()->create(['user_id' => $admin->id]);

    $this->moderation->approve($profile);

    expect($admin->fresh()->role)->toBe('admin');
});

it('rejects an application with a reason the tutor is told', function () {
    $profile = TutorProfile::factory()->pending()->create();

    $this->moderation->reject($profile, 'Please add your teaching experience.');

    expect($profile->refresh()->status)->toBe(TutorStatus::Rejected)
        ->and($profile->rejection_reason)->toBe('Please add your teaching experience.')
        ->and($profile->user->fresh()->role)->toBe('student');

    Notification::assertSentTo($profile->user, TutorRejectedNotification::class);
});

it('suspends and reinstates an approved tutor', function () {
    $profile = TutorProfile::factory()->approved()->create();

    $this->moderation->suspend($profile);
    expect($profile->refresh()->status)->toBe(TutorStatus::Suspended);

    $this->moderation->reinstate($profile);
    expect($profile->refresh()->status)->toBe(TutorStatus::Approved);
});

it('only allows sensible status changes', function (TutorStatus $from, string $action) {
    $profile = TutorProfile::factory()->create(['status' => $from]);

    expect(fn () => match ($action) {
        'approve' => $this->moderation->approve($profile),
        'reject' => $this->moderation->reject($profile, 'A valid reason here.'),
        'suspend' => $this->moderation->suspend($profile),
        'reinstate' => $this->moderation->reinstate($profile),
    })->toThrow(ValidationException::class);

    expect($profile->refresh()->status)->toBe($from);
})->with([
    'approve a draft' => [TutorStatus::Draft, 'approve'],
    'reject a draft' => [TutorStatus::Draft, 'reject'],
    'reject an approved tutor' => [TutorStatus::Approved, 'reject'],
    'suspend a pending tutor' => [TutorStatus::Pending, 'suspend'],
    'reinstate an approved tutor' => [TutorStatus::Approved, 'reinstate'],
    'approve an approved tutor' => [TutorStatus::Approved, 'approve'],
]);

it('lets an admin change their mind about a rejection', function () {
    $profile = TutorProfile::factory()->create(['status' => TutorStatus::Rejected]);

    $this->moderation->approve($profile);

    expect($profile->refresh()->status)->toBe(TutorStatus::Approved)
        ->and($profile->rejection_reason)->toBeNull();
});

it('features and verifies a tutor', function () {
    $profile = TutorProfile::factory()->approved()->create();

    $this->moderation->setFeatured($profile, true, 14);
    $this->moderation->setVerified($profile, true);

    expect($profile->refresh()->isFeatured())->toBeTrue()
        ->and($profile->verified_at)->not->toBeNull();

    $this->moderation->setFeatured($profile, false);
    $this->moderation->setVerified($profile, false);

    expect($profile->refresh()->isFeatured())->toBeFalse()
        ->and($profile->verified_at)->toBeNull();
});
