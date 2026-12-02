<?php

namespace Modules\TutorBooking\Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Review;

/**
 * @extends Factory<Review>
 */
class ReviewFactory extends Factory
{
    protected $model = Review::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $booking = Booking::factory()->status(BookingStatus::Completed)->create();

        return [
            'booking_id' => $booking->id,
            'profile_id' => $booking->profile_id,
            'student_id' => $booking->student_id,
            'rating' => 5,
            'comment' => fake()->sentence(),
            'status' => Review::VISIBLE,
        ];
    }

    public function hidden(): static
    {
        return $this->state(fn () => ['status' => Review::HIDDEN]);
    }
}
