<?php

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\TutorBooking\Models\Booking;

uses(RefreshDatabase::class);

it('renders the Billing payment page for a held booking, without a coupon box', function () {
    seedRenderableSystem(['selling_tax' => 5]);

    foreach (['stripe' => 'Stripe', 'offline' => 'Offline Payment'] as $subType => $name) {
        Setting::query()->create(['type' => 'payment', 'sub_type' => $subType, 'title' => $name, 'fields' => ['active' => true]]);
    }

    $student = User::factory()->create(['role' => 'student']);
    $booking = Booking::factory()->held()->create([
        'student_id' => $student->id, 'profile_id' => bookableTutor()->id, 'price_minor' => 4000,
    ]);

    $response = $this->actingAs($student)
        ->get(route('payments.index', ['from' => 'web', 'item' => 'tutor_booking', 'id' => $booking->uuid]));

    $response->assertOk()
        ->assertSee('Session with')
        ->assertSee('Payable Amount')
        ->assertDontSee('Apply Coupon')
        ->assertSee('id="stripe"', false)
        ->assertDontSee('id="offline"', false);
});
