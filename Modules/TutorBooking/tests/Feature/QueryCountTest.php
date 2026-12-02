<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Review;

uses(RefreshDatabase::class);

/**
 * Count the queries a page runs, so a loop that queries per row shows up as
 * a number that grows with the data.
 */
function queriesFor(Closure $request): int
{
    DB::flushQueryLog();
    DB::enableQueryLog();
    $request();

    return count(DB::getQueryLog());
}

beforeEach(function () {
    seedRenderableSystem();
    $this->student = User::factory()->create(['role' => 'student']);
    $this->admin = User::factory()->create(['role' => 'admin']);
});

it('does not query per row on the booking lists', function (string $routeName, string $role) {
    $tutor = bookableTutor();
    $user = $role === 'admin' ? $this->admin : $this->student;

    $visit = fn () => $this->actingAs($user)->get(route($routeName))->assertOk();

    Booking::factory()->count(2)->create(['student_id' => $this->student->id, 'profile_id' => $tutor->id]);
    $visit();
    $few = queriesFor($visit);

    Booking::factory()->count(12)->create(['student_id' => $this->student->id, 'profile_id' => $tutor->id]);
    $many = queriesFor($visit);

    expect($many)->toBeLessThanOrEqual($few);
})->with([
    'student list' => ['tutoring.bookings.index', 'student'],
    'admin list' => ['tutoring.admin.bookings.index', 'admin'],
]);

it('does not query per row on the tutor directory and admin reviews', function () {
    $visit = fn (string $name, User $user) => fn () => $this->actingAs($user)->get(route($name))->assertOk();

    Review::factory()->create(['profile_id' => bookableTutor()->id]);
    $directory = visitDirectory();
    $reviews = $visit('tutoring.admin.reviews.index', $this->admin);
    $directory();
    $reviews();
    $fewDirectory = queriesFor($directory);
    $fewReviews = queriesFor($reviews);

    foreach (range(1, 8) as $_) {
        $tutor = bookableTutor();
        Review::factory()->create(['profile_id' => $tutor->id]);
    }

    expect(queriesFor($directory))->toBeLessThanOrEqual($fewDirectory)
        ->and(queriesFor($reviews))->toBeLessThanOrEqual($fewReviews);
});

function visitDirectory(): Closure
{
    return fn () => test()->get(route('tutoring.tutors.index'))->assertOk();
}
