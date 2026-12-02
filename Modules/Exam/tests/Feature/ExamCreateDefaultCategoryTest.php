<?php

use App\Models\Instructor;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\Exam\Models\Exam;
use Modules\Exam\Models\ExamCategory;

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
function examPayload(array $overrides = []): array
{
    return array_merge([
        'title' => 'Test Exam',
        'pricing_type' => 'free',
        'expiry_type' => 'lifetime',
        'duration_hours' => 1,
        'duration_minutes' => 0,
        'pass_mark' => 50,
        'total_marks' => 100,
        'max_attempts' => 1,
        'instructor_id' => 1,
    ], $overrides);
}

it('falls back to the default category when none is selected', function () {
    $response = $this->actingAs($this->admin)->post(
        route('exams.store'),
        examPayload(['instructor_id' => $this->instructor->id]),
    );

    $category = ExamCategory::where('slug', 'default')->first();

    expect($category)->not->toBeNull();

    $exam = Exam::firstWhere('title', 'Test Exam');

    expect($exam)->not->toBeNull()
        ->and($exam->exam_category_id)->toBe($category->id);

    $response->assertRedirect(route('exams.edit', [$exam->id]));
});

it('reuses the same default category across multiple exams', function () {
    $this->actingAs($this->admin)->post(
        route('exams.store'),
        examPayload(['title' => 'Exam One', 'instructor_id' => $this->instructor->id]),
    );
    $this->actingAs($this->admin)->post(
        route('exams.store'),
        examPayload(['title' => 'Exam Two', 'instructor_id' => $this->instructor->id]),
    );

    expect(ExamCategory::where('slug', 'default')->count())->toBe(1);
});
