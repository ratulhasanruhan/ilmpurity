<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Models\Credential;
use Modules\TutorBooking\Models\Favourite;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\SubjectCategory;
use Modules\TutorBooking\Models\SubjectRequest;
use Modules\TutorBooking\Models\TutorProfile;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedRenderableSystem();
});

/**
 * An approved tutor teaching one subject.
 *
 * @param  array<string, mixed>  $attributes
 */
function approvedTutor(array $attributes = [], ?Subject $subject = null): TutorProfile
{
    $profile = TutorProfile::factory()->approved()->create($attributes);
    $profile->subjects()->attach(($subject ?? Subject::factory()->create())->id, ['level' => 'expert']);

    return $profile;
}

describe('directory', function () {
    it('lists approved tutors only', function () {
        approvedTutor();
        TutorProfile::factory()->pending()->create();
        TutorProfile::factory()->suspended()->create();
        TutorProfile::factory()->create();

        $this->get(route('tutoring.tutors.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('TutorBooking/front/tutors/index', false)->has('tutors.data', 1));
    });

    it('never exposes private details', function () {
        $profile = approvedTutor();

        $response = $this->get(route('tutoring.tutors.index'))->assertOk();

        expect(json_encode($response->viewData('page')['props']['tutors']))
            ->not->toContain($profile->user->email)
            ->not->toContain('user_id')
            ->not->toContain('rejection_reason');
    });

    it('filters by subject, category, language, price and rating', function () {
        $maths = Subject::factory()->create(['name' => 'Maths', 'slug' => 'maths']);
        $french = Subject::factory()->create(['name' => 'French', 'slug' => 'french']);
        $cheapMaths = approvedTutor(['hourly_rate_minor' => 1500, 'languages' => ['English'], 'rating_avg' => 4.9], $maths);
        $dearFrench = approvedTutor(['hourly_rate_minor' => 9000, 'languages' => ['French'], 'rating_avg' => 3.5], $french);

        $names = fn (array $query) => collect($this->get(route('tutoring.tutors.index', $query))->viewData('page')['props']['tutors']['data'])->pluck('slug')->all();

        expect($names(['subject' => 'maths']))->toBe([$cheapMaths->slug])
            ->and($names(['category' => $french->category->slug]))->toBe([$dearFrench->slug])
            ->and($names(['language' => 'French']))->toBe([$dearFrench->slug])
            ->and($names(['max_rate' => 20]))->toBe([$cheapMaths->slug])
            ->and($names(['min_rate' => 50]))->toBe([$dearFrench->slug])
            ->and($names(['min_rating' => 4.5]))->toBe([$cheapMaths->slug])
            ->and($names(['subject' => 'nothing']))->toBe([]);
    });

    it('searches names, headlines and subjects', function () {
        $byName = approvedTutor();
        $byName->user->update(['name' => 'Xavier Quantum']);
        $byHeadline = approvedTutor(['headline' => 'Specialist in organic chemistry']);
        $bySubject = approvedTutor(subject: Subject::factory()->create(['name' => 'Astrophysics']));

        $found = fn (string $term) => collect($this->get(route('tutoring.tutors.index', ['q' => $term]))->viewData('page')['props']['tutors']['data'])->pluck('slug')->all();

        expect($found('Quantum'))->toBe([$byName->slug])
            ->and($found('organic'))->toBe([$byHeadline->slug])
            ->and($found('Astro'))->toBe([$bySubject->slug]);
    });

    it('treats search wildcards as plain text', function () {
        approvedTutor();

        $this->get(route('tutoring.tutors.index', ['q' => '%']))
            ->assertInertia(fn ($page) => $page->has('tutors.data', 0));
    });

    it('sorts by price and rating, and puts featured tutors first by default', function () {
        $cheap = approvedTutor(['hourly_rate_minor' => 1000, 'rating_avg' => 3.0]);
        $dear = approvedTutor(['hourly_rate_minor' => 8000, 'rating_avg' => 4.8]);
        $featured = approvedTutor(['hourly_rate_minor' => 5000, 'rating_avg' => 2.0, 'featured_until' => now()->addWeek()]);

        $order = fn (string $sort) => collect($this->get(route('tutoring.tutors.index', ['sort' => $sort]))->viewData('page')['props']['tutors']['data'])->pluck('slug')->all();

        expect($order('price_asc'))->toBe([$cheap->slug, $featured->slug, $dear->slug])
            ->and($order('price_desc'))->toBe([$dear->slug, $featured->slug, $cheap->slug])
            ->and($order('rating'))->toBe([$dear->slug, $cheap->slug, $featured->slug])
            ->and($order('best'))->toBe([$featured->slug, $dear->slug, $cheap->slug]);
    });

    it('rejects an unknown sort and paginates twelve at a time', function () {
        $this->get(route('tutoring.tutors.index', ['sort' => 'random']))->assertSessionHasErrors('sort');

        TutorProfile::factory()->approved()->count(14)->create();

        $this->get(route('tutoring.tutors.index'))
            ->assertInertia(fn ($page) => $page->has('tutors.data', 12)->where('tutors.total', 14));
    });

    it('offers only categories and languages that are in use as filters', function () {
        approvedTutor(['languages' => ['Spanish']]);
        SubjectCategory::factory()->create(['name' => 'Empty category']);

        $this->get(route('tutoring.tutors.index'))
            ->assertInertia(fn ($page) => $page->has('facets.categories', 1)->where('facets.languages', ['Spanish']));
    });

    it('marks the viewer’s favourites', function () {
        $student = User::factory()->create(['role' => 'student']);
        $liked = approvedTutor();
        approvedTutor();
        Favourite::create(['user_id' => $student->id, 'profile_id' => $liked->id]);

        $flags = collect($this->actingAs($student)->get(route('tutoring.tutors.index'))->viewData('page')['props']['tutors']['data'])
            ->mapWithKeys(fn ($tutor) => [$tutor['slug'] => $tutor['is_favourite']]);

        expect($flags[$liked->slug])->toBeTrue()->and($flags->filter()->count())->toBe(1);
    });
});

describe('tutor profile page', function () {
    it('shows an approved tutor with their subjects and credentials', function () {
        $profile = approvedTutor(['headline' => 'Calculus made simple']);
        Credential::factory()->create(['profile_id' => $profile->id, 'title' => 'PhD Mathematics']);

        $this->get(route('tutoring.tutors.show', $profile->slug))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/front/tutors/show', false)
                ->where('tutor.headline', 'Calculus made simple')
                ->has('tutor.subject_details', 1)
                ->where('tutor.credentials.0.title', 'PhD Mathematics')
                ->where('booking.defaultDuration', 60)
                ->where('isPublished', true)
                ->where('isOwner', false)
            );
    });

    it('does not leak the tutor’s email or internal fields', function () {
        $profile = approvedTutor();

        $props = json_encode($this->get(route('tutoring.tutors.show', $profile->slug))->viewData('page')['props']['tutor']);

        expect($props)->not->toContain($profile->user->email)->not->toContain('commission')->not->toContain('rejection');
    });

    it('hides tutors that are not approved from the public', function (string $state) {
        $profile = TutorProfile::factory()->{$state}()->create();

        $this->get(route('tutoring.tutors.show', $profile->slug))->assertNotFound();
    })->with(['pending', 'suspended']);

    it('hides a draft profile from the public', function () {
        $profile = TutorProfile::factory()->create();

        $this->get(route('tutoring.tutors.show', $profile->slug))->assertNotFound();
    });

    it('lets the owner and admins preview an unpublished profile', function () {
        $profile = TutorProfile::factory()->pending()->create();
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($profile->user)->get(route('tutoring.tutors.show', $profile->slug))
            ->assertOk()->assertInertia(fn ($page) => $page->where('isOwner', true)->where('isPublished', false));

        $this->actingAs($admin)->get(route('tutoring.tutors.show', $profile->slug))->assertOk();
        $this->actingAs(User::factory()->create(['role' => 'student']))->get(route('tutoring.tutors.show', $profile->slug))->assertNotFound();
    });

    it('returns 404 for an unknown tutor', function () {
        $this->get(route('tutoring.tutors.show', 'nobody-here'))->assertNotFound();
    });
});

describe('slots endpoint', function () {
    beforeEach(function () {
        $this->tutor = TutorProfile::factory()->approved()->withWeekdayAvailability()->create(['timezone' => 'UTC']);
        $this->monday = now('UTC')->next('Monday')->toDateString();
    });

    it('returns slots for a day and counts for the week', function () {
        $response = $this->getJson(route('tutoring.tutors.slots', [$this->tutor->slug, 'duration' => 60, 'timezone' => 'UTC', 'date' => $this->monday]))
            ->assertOk()
            ->assertJsonStructure(['timezone', 'duration', 'counts', 'date', 'slots' => [['starts_at', 'ends_at']]]);

        // 09:00-17:00 with 60 minute sessions every 30 minutes: 15 starts.
        expect($response->json('slots'))->toHaveCount(15)
            ->and($response->json('slots.0.starts_at'))->toBe($this->monday.'T09:00:00Z')
            ->and($response->json('counts'))->toHaveCount(7);
    });

    it('returns only counts when no date is given', function () {
        $this->getJson(route('tutoring.tutors.slots', [$this->tutor->slug, 'duration' => 30, 'timezone' => 'UTC', 'days' => 3]))
            ->assertOk()
            ->assertJsonMissingPath('slots')
            ->assertJsonCount(3, 'counts');
    });

    it('rejects an unsupported duration, an invalid time zone and too many days', function (array $query, string $field) {
        $this->getJson(route('tutoring.tutors.slots', [$this->tutor->slug, ...$query]))->assertJsonValidationErrors($field);
    })->with([
        'duration not offered' => [['duration' => 47, 'timezone' => 'UTC'], 'duration'],
        'no duration' => [['timezone' => 'UTC'], 'duration'],
        'made up zone' => [['duration' => 60, 'timezone' => 'Mars/Base'], 'timezone'],
        'too many days' => [['duration' => 60, 'timezone' => 'UTC', 'days' => 60], 'days'],
        'malformed date' => [['duration' => 60, 'timezone' => 'UTC', 'date' => '01/06/2026'], 'date'],
    ]);

    it('does not serve slots for a tutor who is not approved', function () {
        $pending = TutorProfile::factory()->pending()->withWeekdayAvailability()->create();

        $this->getJson(route('tutoring.tutors.slots', [$pending->slug, 'duration' => 60, 'timezone' => 'UTC']))->assertNotFound();
    });

    it('expresses the same slot in UTC whatever the viewer’s zone', function () {
        $tokyo = $this->getJson(route('tutoring.tutors.slots', [$this->tutor->slug, 'duration' => 60, 'timezone' => 'Asia/Tokyo', 'date' => now('Asia/Tokyo')->next('Tuesday')->toDateString()]));

        expect($tokyo->json('slots.0.starts_at'))->toEndWith('Z');
    });
});

describe('favourites', function () {
    beforeEach(function () {
        $this->student = User::factory()->create(['role' => 'student']);
        $this->tutor = approvedTutor();
    });

    it('toggles a favourite on and off', function () {
        $this->actingAs($this->student)->post(route('tutoring.favourites.toggle', $this->tutor->slug))->assertRedirect();
        expect(Favourite::count())->toBe(1);

        $this->actingAs($this->student)->post(route('tutoring.favourites.toggle', $this->tutor->slug))->assertRedirect();
        expect(Favourite::count())->toBe(0);
    });

    it('does not let a tutor favourite themselves', function () {
        $this->actingAs($this->tutor->user)->post(route('tutoring.favourites.toggle', $this->tutor->slug))->assertForbidden();
    });

    it('requires login', function () {
        $this->post(route('tutoring.favourites.toggle', $this->tutor->slug))->assertRedirect();
        $this->get(route('tutoring.favourites.index'))->assertRedirect();
    });

    it('lists the viewer’s favourites, leaving out tutors who are no longer approved', function () {
        $suspended = approvedTutor();
        Favourite::create(['user_id' => $this->student->id, 'profile_id' => $this->tutor->id]);
        Favourite::create(['user_id' => $this->student->id, 'profile_id' => $suspended->id]);
        $suspended->update(['status' => 'suspended']);

        $this->actingAs($this->student)->get(route('tutoring.favourites.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('TutorBooking/front/favourites', false)->has('tutors', 1));
    });
});

describe('subjects', function () {
    it('shows active subjects with how many approved tutors teach them', function () {
        $subject = Subject::factory()->create(['name' => 'Chemistry']);
        $subject->profiles()->attach([
            TutorProfile::factory()->approved()->create()->id,
            TutorProfile::factory()->pending()->create()->id,
        ]);
        Subject::factory()->create(['is_active' => false, 'category_id' => $subject->category_id]);

        $this->get(route('tutoring.subjects.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/front/subjects/index', false)
                ->has('categories.0.subjects', 1)
                ->where('categories.0.subjects.0.tutors_count', 1)
            );
    });

    it('sends a subject page to the filtered directory', function () {
        $subject = Subject::factory()->create();

        $this->get(route('tutoring.subjects.show', $subject->slug))->assertRedirect(route('tutoring.tutors.index', ['subject' => $subject->slug]));
        $this->get(route('tutoring.subjects.show', 'missing'))->assertNotFound();
    });
});

describe('subject requests', function () {
    it('lets a visitor ask for a subject with their details', function () {
        $this->post(route('tutoring.subject-requests.store'), ['name' => 'Visitor', 'email' => 'v@example.com', 'subject_name' => 'Quantum computing'])
            ->assertSessionHas('success');

        expect(SubjectRequest::first()->email)->toBe('v@example.com');
    });

    it('uses the account details of a signed-in user', function () {
        $user = User::factory()->create(['role' => 'student']);

        $this->actingAs($user)->post(route('tutoring.subject-requests.store'), ['subject_name' => 'Latin'])->assertSessionHas('success');

        expect(SubjectRequest::first()->user_id)->toBe($user->id)->and(SubjectRequest::first()->email)->toBe($user->email);
    });

    it('needs a subject and, for visitors, contact details', function () {
        $this->post(route('tutoring.subject-requests.store'), ['subject_name' => ''])->assertSessionHasErrors(['subject_name', 'name', 'email']);
    });
});
