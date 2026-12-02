<?php

namespace Modules\TutorBooking\Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\BookingLifecycleService;
use Modules\TutorBooking\Services\ReviewService;

/**
 * A believable marketplace for screenshots and QA: tutors with weekday
 * availability, and students with upcoming, finished and cancelled bookings.
 *
 *     php artisan module:seed TutorBooking --class=TutorBookingDemoSeeder
 */
class TutorBookingDemoSeeder extends Seeder
{
    public function run(BookingLifecycleService $lifecycle, ReviewService $reviews): void
    {
        $subjects = Subject::factory()->count(5)->create();

        $tutors = TutorProfile::factory()->count(6)->approved()->withWeekdayAvailability()->create();
        $tutors->each(fn (TutorProfile $tutor) => $tutor->subjects()->attach(
            $subjects->random(2)->pluck('id')->mapWithKeys(fn ($id) => [$id => ['level' => 'expert']])->all(),
        ));

        $students = User::factory()->count(10)->create(['role' => 'student']);

        foreach ($students as $student) {
            $tutor = $tutors->random();

            // One finished, reviewed session.
            $done = Booking::factory()->create([
                'student_id' => $student->id,
                'profile_id' => $tutor->id,
                'status' => BookingStatus::Completed,
                'starts_at' => now()->subDays(rand(2, 20))->startOfHour(),
                'ends_at' => now()->subDays(rand(2, 20))->startOfHour()->addHour(),
                'completed_at' => now()->subDay(),
            ]);
            $tutor->increment('sessions_completed');
            $reviews->create($done, $student, rand(4, 5), fake()->sentence());

            // One upcoming session and one that fell through.
            Booking::factory()->create(['student_id' => $student->id, 'profile_id' => $tutors->random()->id]);
            Booking::factory()->create([
                'student_id' => $student->id, 'profile_id' => $tutors->random()->id,
                'status' => BookingStatus::Cancelled, 'cancelled_by' => 'student', 'cancelled_at' => now(),
            ]);
        }
    }
}
