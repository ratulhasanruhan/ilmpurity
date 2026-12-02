<?php

namespace Modules\TutorBooking\Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * @extends Factory<Booking>
 */
class BookingFactory extends Factory
{
    protected $model = Booking::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $start = now()->addDays(3)->startOfHour();

        return [
            'uuid' => (string) Str::uuid(),
            'student_id' => User::factory()->state(['role' => 'student']),
            'profile_id' => TutorProfile::factory()->approved(),
            'subject_id' => null,
            'type' => 'single',
            'status' => BookingStatus::Confirmed,
            'starts_at' => $start,
            'ends_at' => $start->copy()->addHour(),
            'duration_min' => 60,
            'list_price_minor' => 5000,
            'price_minor' => 5000,
            'tax_minor' => 0,
            'currency' => 'USD',
            'approval_mode' => 'auto',
            'paid_at' => now(),
            'confirmed_at' => now(),
        ];
    }

    public function status(BookingStatus $status): static
    {
        return $this->state(fn () => ['status' => $status]);
    }

    public function held(int $minutes = 10): static
    {
        return $this->state(fn () => [
            'status' => BookingStatus::Held,
            'hold_expires_at' => now()->addMinutes($minutes),
            'paid_at' => null,
            'confirmed_at' => null,
        ]);
    }

    public function pendingApproval(): static
    {
        return $this->state(fn () => [
            'status' => BookingStatus::PendingApproval,
            'approval_mode' => 'manual',
            'respond_by' => now()->addDay(),
            'confirmed_at' => null,
        ]);
    }

    public function startingAt(\DateTimeInterface $start, int $minutes = 60): static
    {
        return $this->state(fn () => [
            'starts_at' => $start,
            'ends_at' => (clone $start)->modify("+{$minutes} minutes"),
            'duration_min' => $minutes,
        ]);
    }
}
