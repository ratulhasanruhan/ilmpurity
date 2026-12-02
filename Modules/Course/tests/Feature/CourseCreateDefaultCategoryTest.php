<?php

use App\Models\Instructor;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\Course\Models\Course;
use Modules\Course\Models\CourseCategory;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->admin = User::factory()->create(['role' => 'admin']);

    $instructorUser = User::factory()->create(['role' => 'instructor']);
    $this->instructor = Instructor::create([
        'user_id' => $instructorUser->id,
        'status' => 'approved',
        'skills' => [],
        'biography' => 'Test biography',
        'resume' => '',
        'designation' => 'Instructor',
    ]);
});

/** @return array<string, mixed> */
function coursePayload(array $overrides = []): array
{
    return array_merge([
        'title' => 'Test Course',
        'short_description' => 'A short description.',
        'level' => 'beginner',
        'language' => 'en',
        'pricing_type' => 'free',
        'status' => 'draft',
        'expiry_type' => 'lifetime',
        'instructor_id' => 1,
    ], $overrides);
}

it('falls back to the default category when none is selected', function () {
    $response = $this->actingAs($this->admin)->post(
        route('courses.store'),
        coursePayload(['instructor_id' => $this->instructor->id]),
    );

    $category = CourseCategory::bySlug('default')->first();

    expect($category)->not->toBeNull();

    $course = Course::firstWhere('title', 'Test Course');

    expect($course)->not->toBeNull()
        ->and($course->course_category_id)->toBe($category->id);

    $response->assertRedirect(route('courses.edit', [$course->id]));
});

it('reuses the same default category across multiple courses', function () {
    $this->actingAs($this->admin)->post(
        route('courses.store'),
        coursePayload(['title' => 'Course One', 'instructor_id' => $this->instructor->id]),
    );
    $this->actingAs($this->admin)->post(
        route('courses.store'),
        coursePayload(['title' => 'Course Two', 'instructor_id' => $this->instructor->id]),
    );

    expect(CourseCategory::where('slug', 'default')->count())->toBe(1);
});
