<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\AvailabilityRule;
use Modules\TutorBooking\Models\Credential;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\SubjectCategory;
use Modules\TutorBooking\Models\TutorProfile;

uses(RefreshDatabase::class);

it('builds a tutor profile with its subjects, availability and credentials', function () {
    $profile = TutorProfile::factory()->approved()->withSubjects(2)->withWeekdayAvailability()->create();
    Credential::factory()->create(['profile_id' => $profile->id]);

    expect($profile->status)->toBe(TutorStatus::Approved)
        ->and($profile->subjects)->toHaveCount(2)
        ->and($profile->availabilityRules)->toHaveCount(5)
        ->and($profile->credentials)->toHaveCount(1)
        ->and($profile->user->name)->not->toBeEmpty()
        ->and($profile->hourlyRate())->toBe($profile->hourly_rate_minor / 100);
});

it('only exposes approved profiles through the approved scope', function () {
    TutorProfile::factory()->approved()->create();
    TutorProfile::factory()->pending()->create();
    TutorProfile::factory()->suspended()->create();
    TutorProfile::factory()->create();

    expect(TutorProfile::approved()->count())->toBe(1);
});

it('generates a unique url-safe slug', function () {
    TutorProfile::factory()->create(['slug' => 'ada-lovelace']);

    expect(TutorProfile::uniqueSlug('Ada Lovelace'))->toBe('ada-lovelace-2')
        ->and(TutorProfile::uniqueSlug('Grace Hopper'))->toBe('grace-hopper')
        ->and(TutorProfile::uniqueSlug('!!!'))->toBe('tutor');
});

it('treats a pending profile as locked and a future featured date as featured', function () {
    $pending = TutorProfile::factory()->pending()->create();
    $featured = TutorProfile::factory()->approved()->create(['featured_until' => now()->addWeek()]);
    $expired = TutorProfile::factory()->approved()->create(['featured_until' => now()->subDay()]);

    expect($pending->isEditable())->toBeFalse()
        ->and($featured->isFeatured())->toBeTrue()
        ->and($expired->isFeatured())->toBeFalse();
});

it('removes a tutor’s dependent rows with the profile', function () {
    $profile = TutorProfile::factory()->withSubjects()->withWeekdayAvailability()->create();

    $profile->delete();

    expect(AvailabilityRule::count())->toBe(0)
        ->and(Subject::count())->toBe(1);
});

it('lists a category with its subjects in order', function () {
    $category = SubjectCategory::factory()->create();
    Subject::factory()->create(['category_id' => $category->id, 'name' => 'B', 'sort_order' => 2]);
    Subject::factory()->create(['category_id' => $category->id, 'name' => 'A', 'sort_order' => 1]);

    expect($category->subjects->pluck('name')->all())->toBe(['A', 'B']);
});
