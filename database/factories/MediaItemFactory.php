<?php

namespace Database\Factories;

use App\Enums\MediaGroup;
use App\Models\MediaItem;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MediaItem>
 */
class MediaItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->word().'.jpg',
            'group' => MediaGroup::IMAGES,
            'disk' => 'public',
            'path' => 'media-library/images/'.fake()->uuid().'.jpg',
            'mime_type' => 'image/jpeg',
            'size' => fake()->numberBetween(1024, 1024 * 1024),
        ];
    }
}
