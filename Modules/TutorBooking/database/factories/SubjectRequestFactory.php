<?php

namespace Modules\TutorBooking\Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Modules\TutorBooking\Enums\SubjectRequestStatus;
use Modules\TutorBooking\Models\SubjectRequest;

/**
 * @extends Factory<SubjectRequest>
 */
class SubjectRequestFactory extends Factory
{
    protected $model = SubjectRequest::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => null,
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'subject_name' => fake()->words(2, true),
            'details' => fake()->sentence(),
            'status' => SubjectRequestStatus::Pending,
        ];
    }
}
