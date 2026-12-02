<?php

namespace Modules\TutorBooking\Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Modules\TutorBooking\Models\AvailabilityRule;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * @extends Factory<AvailabilityRule>
 */
class AvailabilityRuleFactory extends Factory
{
    protected $model = AvailabilityRule::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'profile_id' => TutorProfile::factory(),
            'weekday' => 1,
            'starts_at' => '09:00:00',
            'ends_at' => '17:00:00',
        ];
    }
}
