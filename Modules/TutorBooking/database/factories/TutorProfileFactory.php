<?php

namespace Modules\TutorBooking\Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use Modules\TutorBooking\Enums\TeachingStyle;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\AvailabilityRule;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * @extends Factory<TutorProfile>
 */
class TutorProfileFactory extends Factory
{
    protected $model = TutorProfile::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->name();

        return [
            'user_id' => User::factory()->state(['name' => $name, 'role' => 'student']),
            'slug' => Str::slug($name).'-'.Str::lower(Str::random(5)),
            'headline' => fake()->sentence(8),
            'bio' => fake()->paragraphs(2, true),
            'teaching_style' => fake()->randomElement(TeachingStyle::cases()),
            'best_for' => ['High school'],
            'experience_years' => fake()->numberBetween(1, 20),
            'hourly_rate_minor' => fake()->numberBetween(1500, 9000),
            'trial_rate_minor' => null,
            'timezone' => 'UTC',
            'country' => fake()->country(),
            'city' => fake()->city(),
            'languages' => ['English'],
            'status' => TutorStatus::Draft,
            'onboarding_step' => 1,
        ];
    }

    /**
     * An approved tutor, promoted to an instructor the way real approval does.
     */
    public function approved(): static
    {
        return $this->state(fn () => [
            'status' => TutorStatus::Approved,
            'approved_at' => now(),
            'onboarding_step' => 6,
        ])->afterCreating(function (TutorProfile $profile) {
            if ($profile->user->role === 'student') {
                $profile->user->update(['role' => 'instructor']);
            }
        });
    }

    public function pending(): static
    {
        return $this->state(fn () => [
            'status' => TutorStatus::Pending,
            'submitted_at' => now(),
            'onboarding_step' => 6,
        ]);
    }

    public function suspended(): static
    {
        return $this->state(fn () => ['status' => TutorStatus::Suspended]);
    }

    /**
     * Open Monday to Friday, 09:00-17:00 in the tutor's time zone.
     */
    public function withWeekdayAvailability(): static
    {
        return $this->afterCreating(function (TutorProfile $profile) {
            foreach ([1, 2, 3, 4, 5] as $weekday) {
                AvailabilityRule::factory()->create([
                    'profile_id' => $profile->id,
                    'weekday' => $weekday,
                    'starts_at' => '09:00:00',
                    'ends_at' => '17:00:00',
                ]);
            }
        });
    }

    /**
     * @param  int  $count  Number of subjects to attach.
     */
    public function withSubjects(int $count = 1): static
    {
        return $this->afterCreating(function (TutorProfile $profile) use ($count) {
            $profile->subjects()->attach(
                Subject::factory()->count($count)->create()->pluck('id')->all(),
                ['level' => 'advanced'],
            );
        });
    }
}
