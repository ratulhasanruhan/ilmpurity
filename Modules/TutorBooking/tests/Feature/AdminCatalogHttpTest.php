<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\SubjectRequestStatus;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\SubjectCategory;
use Modules\TutorBooking\Models\SubjectRequest;
use Modules\TutorBooking\Models\TutorProfile;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedRenderableSystem();
    $this->admin = User::factory()->create(['role' => 'admin']);
});

describe('subjects', function () {
    it('shows categories with their subjects and tutor counts', function () {
        $subject = Subject::factory()->create();
        $subject->profiles()->attach(TutorProfile::factory()->approved()->create()->id);

        $this->actingAs($this->admin)->get(route('tutoring.admin.subjects.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/admin/subjects', false)
                ->has('categories', 1)
                ->where('categories.0.subjects.0.tutors_count', 1)
            );
    });

    it('creates a category and a subject with generated unique slugs', function () {
        $this->actingAs($this->admin)->post(route('tutoring.admin.subjects.categories.store'), ['name' => 'Languages'])->assertSessionHas('success');
        $this->actingAs($this->admin)->post(route('tutoring.admin.subjects.categories.store'), ['name' => 'Languages'])->assertSessionHas('success');

        $category = SubjectCategory::orderBy('id')->first();

        $this->actingAs($this->admin)->post(route('tutoring.admin.subjects.store'), ['category_id' => $category->id, 'name' => 'English'])->assertSessionHas('success');
        $this->actingAs($this->admin)->post(route('tutoring.admin.subjects.store'), ['category_id' => $category->id, 'name' => 'English'])->assertSessionHas('success');

        expect(SubjectCategory::pluck('slug')->all())->toBe(['languages', 'languages-2'])
            ->and(Subject::pluck('slug')->all())->toBe(['english', 'english-2']);
    });

    it('updates a subject and keeps its own slug free', function () {
        $subject = Subject::factory()->create(['name' => 'Maths', 'slug' => 'maths']);

        $this->actingAs($this->admin)
            ->put(route('tutoring.admin.subjects.update', $subject), ['category_id' => $subject->category_id, 'name' => 'Mathematics', 'slug' => 'maths', 'is_active' => false])
            ->assertSessionHas('success');

        expect($subject->fresh()->name)->toBe('Mathematics')
            ->and($subject->fresh()->slug)->toBe('maths')
            ->and($subject->fresh()->is_active)->toBeFalse();
    });

    it('validates subject input', function () {
        $this->actingAs($this->admin)
            ->post(route('tutoring.admin.subjects.store'), ['category_id' => 999, 'name' => ''])
            ->assertSessionHasErrors(['category_id', 'name']);
    });

    it('will not delete a category that still has subjects', function () {
        $subject = Subject::factory()->create();

        $this->actingAs($this->admin)->delete(route('tutoring.admin.subjects.categories.destroy', $subject->category_id))->assertSessionHas('error');

        expect(SubjectCategory::count())->toBe(1);

        $subject->delete();
        $this->actingAs($this->admin)->delete(route('tutoring.admin.subjects.categories.destroy', $subject->category_id))->assertSessionHas('success');

        expect(SubjectCategory::count())->toBe(0);
    });

    it('will not delete a subject that a tutor teaches', function () {
        $subject = Subject::factory()->create();
        $subject->profiles()->attach(TutorProfile::factory()->create()->id);

        $this->actingAs($this->admin)->delete(route('tutoring.admin.subjects.destroy', $subject))->assertSessionHas('error');

        expect(Subject::count())->toBe(1);
    });

    it('keeps non-admins out', function (string $role) {
        $user = User::factory()->create(['role' => $role]);

        $this->actingAs($user)->get(route('tutoring.admin.subjects.index'))->assertRedirect();
        $this->actingAs($user)->post(route('tutoring.admin.subjects.categories.store'), ['name' => 'X'])->assertRedirect();

        expect(SubjectCategory::count())->toBe(0);
    })->with(['student', 'instructor']);
});

describe('subject requests', function () {
    it('lists requests and filters by status', function () {
        SubjectRequest::factory()->create();
        SubjectRequest::factory()->create(['status' => SubjectRequestStatus::Matched]);

        $this->actingAs($this->admin)->get(route('tutoring.admin.subject-requests.index', ['status' => 'matched']))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('TutorBooking/admin/subject-requests', false)->has('requests.data', 1));
    });

    it('records the status and reply', function () {
        $request = SubjectRequest::factory()->create();

        $this->actingAs($this->admin)
            ->put(route('tutoring.admin.subject-requests.update', $request), ['status' => 'matched', 'admin_reply' => 'We added it.'])
            ->assertSessionHas('success');

        expect($request->fresh()->status)->toBe(SubjectRequestStatus::Matched)
            ->and($request->fresh()->admin_reply)->toBe('We added it.');
    });

    it('rejects an unknown status', function () {
        $request = SubjectRequest::factory()->create();

        $this->actingAs($this->admin)
            ->put(route('tutoring.admin.subject-requests.update', $request), ['status' => 'banana'])
            ->assertSessionHasErrors('status');
    });
});

describe('tutor moderation', function () {
    beforeEach(fn () => Notification::fake());

    it('lists tutors with status counts and filters by status', function () {
        TutorProfile::factory()->pending()->count(2)->create();
        TutorProfile::factory()->approved()->create();

        $this->actingAs($this->admin)->get(route('tutoring.admin.tutors.index', ['status' => 'pending']))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/admin/tutors', false)
                ->has('tutors.data', 2)
                ->where('counts.pending', 2)
                ->where('counts.approved', 1)
                ->where('counts.draft', 0)
            );
    });

    it('finds tutors by name or email', function () {
        $match = TutorProfile::factory()->pending()->create();
        $match->user->update(['name' => 'Zebediah Quill']);
        TutorProfile::factory()->pending()->create();

        $this->actingAs($this->admin)->get(route('tutoring.admin.tutors.index', ['search' => 'Zebediah']))
            ->assertInertia(fn ($page) => $page->has('tutors.data', 1)->where('tutors.data.0.name', 'Zebediah Quill'));
    });

    it('approves, suspends and reinstates', function () {
        $profile = TutorProfile::factory()->pending()->create();

        $this->actingAs($this->admin)->post(route('tutoring.admin.tutors.approve', $profile))->assertSessionHas('success');
        expect($profile->fresh()->status)->toBe(TutorStatus::Approved);

        $this->actingAs($this->admin)->post(route('tutoring.admin.tutors.suspend', $profile))->assertSessionHas('success');
        expect($profile->fresh()->status)->toBe(TutorStatus::Suspended);

        $this->actingAs($this->admin)->post(route('tutoring.admin.tutors.reinstate', $profile))->assertSessionHas('success');
        expect($profile->fresh()->status)->toBe(TutorStatus::Approved);
    });

    it('needs a reason to reject', function () {
        $profile = TutorProfile::factory()->pending()->create();

        $this->actingAs($this->admin)->post(route('tutoring.admin.tutors.reject', $profile), ['reason' => 'no'])->assertSessionHasErrors('reason');
        $this->actingAs($this->admin)->post(route('tutoring.admin.tutors.reject', $profile), ['reason' => 'Please describe your experience.'])->assertSessionHas('success');

        expect($profile->fresh()->status)->toBe(TutorStatus::Rejected);
    });

    it('explains an impossible status change instead of failing', function () {
        $profile = TutorProfile::factory()->create();

        $this->actingAs($this->admin)->post(route('tutoring.admin.tutors.approve', $profile))
            ->assertSessionHas('error');

        expect($profile->fresh()->status)->toBe(TutorStatus::Draft);
    });

    it('features and verifies', function () {
        $profile = TutorProfile::factory()->approved()->create();

        $this->actingAs($this->admin)->put(route('tutoring.admin.tutors.feature', $profile), ['featured' => true])->assertSessionHas('success');
        $this->actingAs($this->admin)->put(route('tutoring.admin.tutors.verify', $profile), ['verified' => true])->assertSessionHas('success');

        expect($profile->fresh()->isFeatured())->toBeTrue()
            ->and($profile->fresh()->verified_at)->not->toBeNull();
    });

    it('keeps non-admins out', function (string $role) {
        $profile = TutorProfile::factory()->pending()->create();
        $user = User::factory()->create(['role' => $role]);

        $this->actingAs($user)->post(route('tutoring.admin.tutors.approve', $profile))->assertRedirect();

        expect($profile->fresh()->status)->toBe(TutorStatus::Pending);
    })->with(['student', 'instructor']);
});
