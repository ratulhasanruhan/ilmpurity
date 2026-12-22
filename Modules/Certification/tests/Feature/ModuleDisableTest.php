<?php

use App\Models\Instructor;
use App\Models\User;
use App\Services\Plugins\PluginManagerService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Modules\Course\Models\Course;
use Modules\Course\Models\CourseCategory;
use Modules\Course\Models\CourseEnrollment;
use Modules\Exam\Models\Exam;
use Modules\Exam\Models\ExamCategory;
use Modules\Exam\Models\ExamEnrollment;
use Nwidart\Modules\Facades\Module;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withoutVite();
    $this->statusPath = base_path('modules_statuses.json');
    $this->originalStatuses = File::get($this->statusPath);

    $instructorUser = User::factory()->create(['role' => 'instructor']);
    $this->instructor = Instructor::create([
        'user_id' => $instructorUser->id,
        'status' => 'approved',
        'skills' => [],
        'biography' => 'Test biography',
        'resume' => '',
        'designation' => 'Instructor',
    ]);
    $instructorUser->update(['instructor_id' => $this->instructor->id]);

    $courseCategory = CourseCategory::create(['title' => 'Dev', 'slug' => 'dev']);
    $this->course = Course::create([
        'title' => 'Test Course',
        'slug' => 'test-course',
        'short_description' => 'Short.',
        'level' => 'beginner',
        'language' => 'en',
        'pricing_type' => 'free',
        'status' => 'approved',
        'expiry_type' => 'lifetime',
        'drip_content' => false,
        'user_id' => $instructorUser->id,
        'instructor_id' => $this->instructor->id,
        'course_category_id' => $courseCategory->id,
        'course_type' => 'general',
    ]);

    $examCategory = ExamCategory::create([
        'title' => 'Default',
        'slug' => 'default',
        'icon' => 'book',
    ]);
    $this->exam = Exam::create([
        'title' => 'Test Exam',
        'slug' => 'test-exam',
        'instructor_id' => $this->instructor->id,
        'exam_category_id' => $examCategory->id,
        'pricing_type' => 'free',
        'expiry_type' => 'lifetime',
        'duration_hours' => 1,
        'duration_minutes' => 0,
        'pass_mark' => 50,
        'total_marks' => 100,
        'max_attempts' => 1,
        'status' => 'approved',
    ]);

    $this->student = User::factory()->create(['role' => 'student']);
    CourseEnrollment::create([
        'enrollment_type' => 'free',
        'entry_date' => now(),
        'user_id' => $this->student->id,
        'course_id' => $this->course->id,
    ]);
    ExamEnrollment::create([
        'enrollment_type' => 'free',
        'entry_date' => now(),
        'user_id' => $this->student->id,
        'exam_id' => $this->exam->id,
    ]);
});

afterEach(function () {
    File::put($this->statusPath, $this->originalStatuses);
});

it('is a manageable core module', function () {
    expect(config('plugins.core_modules'))->toContain('Certification')
        ->and(config('plugins.unlisted_core_modules'))->not->toContain('Certification');
});

it('hides student certificate pages while the module is switched off', function () {
    $this->actingAs($this->student)
        ->get(route('student.course.show', ['id' => $this->course->id, 'tab' => 'certificate']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pluginStatuses.Certification', true));

    $this->actingAs($this->student)
        ->get(route('student.exam.show', ['id' => $this->exam->id, 'tab' => 'certificate']))
        ->assertOk();

    app(PluginManagerService::class)->toggleCoreModule('Certification', false);

    expect(Module::isEnabled('Certification'))->toBeFalse();

    $this->actingAs($this->student)
        ->get(route('student.course.show', ['id' => $this->course->id, 'tab' => 'certificate']))
        ->assertNotFound();

    $this->actingAs($this->student)
        ->get(route('student.exam.show', ['id' => $this->exam->id, 'tab' => 'certificate']))
        ->assertNotFound();

    $this->actingAs($this->student)
        ->get(route('student.course.show', ['id' => $this->course->id, 'tab' => 'modules']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('pluginStatuses.Certification', false));
});

it('hides admin certification pages while the module is switched off', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)->get(route('certificate.templates.index'))->assertOk();

    app(PluginManagerService::class)->toggleCoreModule('Certification', false);

    $this->actingAs($admin)->get(route('certificate.templates.index'))->assertNotFound();
});

it('can be switched back on', function () {
    $manager = app(PluginManagerService::class);

    $manager->toggleCoreModule('Certification', false);
    $manager->toggleCoreModule('Certification', true);

    expect(Module::isEnabled('Certification'))->toBeTrue();
});

it('lets an admin switch certification off through the plugins toggle', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    $toggleUrl = route('plugins.core.toggle', ['module' => 'Certification']);

    expect($toggleUrl)->not->toContain('plugins/core');

    $this->actingAs($admin)
        ->put($toggleUrl, ['enabled' => false])
        ->assertRedirect(route('plugins.index'));

    expect(Module::isEnabled('Certification'))->toBeFalse();
});
