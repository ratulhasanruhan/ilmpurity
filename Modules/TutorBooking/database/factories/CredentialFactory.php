<?php

namespace Modules\TutorBooking\Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Modules\TutorBooking\Enums\CredentialType;
use Modules\TutorBooking\Models\Credential;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * @extends Factory<Credential>
 */
class CredentialFactory extends Factory
{
    protected $model = Credential::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'profile_id' => TutorProfile::factory(),
            'type' => CredentialType::Education,
            'title' => fake()->jobTitle(),
            'institution' => fake()->company(),
            'year_from' => 2010,
            'year_to' => 2014,
            'description' => null,
        ];
    }
}
