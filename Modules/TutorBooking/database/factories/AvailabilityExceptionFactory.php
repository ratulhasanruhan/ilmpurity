<?php

namespace Modules\TutorBooking\Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Modules\TutorBooking\Enums\AvailabilityExceptionKind;
use Modules\TutorBooking\Models\AvailabilityException;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * @extends Factory<AvailabilityException>
 */
class AvailabilityExceptionFactory extends Factory
{
    protected $model = AvailabilityException::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'profile_id' => TutorProfile::factory(),
            'date' => now()->addDays(3)->toDateString(),
            'kind' => AvailabilityExceptionKind::Blocked,
            'starts_at' => null,
            'ends_at' => null,
            'note' => null,
        ];
    }
}
