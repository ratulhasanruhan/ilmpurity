<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Database\Seeders\TutorBookingDemoSeeder;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Services\BookingLifecycleService;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedRenderableSystem();
    Notification::fake();

    $this->admin = User::factory()->create(['role' => 'admin']);
    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);

    $this->booking = fn (array $attributes = []) => Booking::factory()->create(array_merge([
        'student_id' => $this->student->id, 'profile_id' => $this->tutor->id,
    ], $attributes));
});

describe('dashboard', function () {
    it('summarises tutors, the booking funnel and health', function () {
        ($this->booking)();
        ($this->booking)(['status' => BookingStatus::Completed]);
        Booking::factory()->held()->create(['student_id' => $this->student->id, 'profile_id' => $this->tutor->id]);
        Review::factory()->create(['profile_id' => $this->tutor->id, 'rating' => 4]);

        $this->actingAs($this->admin)->get(route('tutoring.admin.dashboard'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('TutorBooking/admin/dashboard', false)
                ->where('tutors.approved', 2)
                ->where('funnel.started', 4)
                ->where('funnel.paid', 3)
                ->where('funnel.completed', 2)
                ->where('rating.count', 1)
                ->where('health.booksBalance', true)
                ->has('health.lastTick'));
    });

    it('is for admins only', function (string $role) {
        $this->actingAs(User::factory()->create(['role' => $role]))
            ->get(route('tutoring.admin.dashboard'))->assertRedirect();
    })->with(['student', 'instructor']);
});

describe('bookings command centre', function () {
    it('filters by status, name and date', function () {
        ($this->booking)();
        ($this->booking)(['status' => BookingStatus::Cancelled]);

        $get = fn (array $query) => $this->actingAs($this->admin)->get(route('tutoring.admin.bookings.index', $query));

        $get([])->assertInertia(fn ($page) => $page->has('bookings.data', 2));
        $get(['status' => 'cancelled'])->assertInertia(fn ($page) => $page->has('bookings.data', 1));
        $get(['q' => $this->student->name])->assertInertia(fn ($page) => $page->has('bookings.data', 2));
        $get(['q' => 'nobody-by-this-name'])->assertInertia(fn ($page) => $page->has('bookings.data', 0));
        $get(['from' => now()->addYear()->toDateString()])->assertInertia(fn ($page) => $page->has('bookings.data', 0));
        $get(['status' => 'bogus'])->assertSessionHasErrors('status');
    });

    it('lets an admin cancel a booking and refund the student in full', function () {
        $booking = app(BookingLifecycleService::class)->markPaid(
            Booking::factory()->held()->create(['student_id' => $this->student->id, 'profile_id' => $this->tutor->id, 'price_minor' => 5000, 'starts_at' => now()->addHours(2), 'ends_at' => now()->addHours(3)]),
            'T-1',
        );

        $this->actingAs($this->admin)->post(route('tutoring.admin.bookings.cancel', $booking), ['reason' => 'Safety'])->assertRedirect();

        expect($booking->fresh()->status)->toBe(BookingStatus::Cancelled)
            ->and($booking->fresh()->cancelled_by)->toBe('admin')
            ->and($booking->fresh()->refund_percent)->toBe(100);
    });

    it('keeps others out of the cancel action', function () {
        $booking = ($this->booking)();

        $this->actingAs($this->student)->post(route('tutoring.admin.bookings.cancel', $booking))->assertRedirect();

        expect($booking->fresh()->status)->toBe(BookingStatus::Confirmed);
    });
});

describe('CSV reports', function () {
    it('exports bookings and neutralises spreadsheet formulas in names', function () {
        $this->student->update(['name' => '=HYPERLINK("http://evil")']);
        ($this->booking)(['starts_at' => now()->addDay(), 'ends_at' => now()->addDay()->addHour()]);

        $response = $this->actingAs($this->admin)->get(route('tutoring.admin.reports.bookings', ['to' => now()->addWeek()->toDateString()]));

        $response->assertOk()->assertDownload();
        $csv = $response->streamedContent();

        expect($csv)->toContain('Booking,Status,Student')
            ->and($csv)->toContain("'=HYPERLINK")
            ->and($csv)->not->toContain(',=HYPERLINK');
    });

    it('exports the ledger', function () {
        app(BookingLifecycleService::class)->markPaid(
            Booking::factory()->held()->create(['student_id' => $this->student->id, 'profile_id' => $this->tutor->id, 'price_minor' => 5000]),
            'T-2',
        );

        $csv = $this->actingAs($this->admin)->get(route('tutoring.admin.reports.ledger'))->streamedContent();

        expect($csv)->toContain('platform_escrow')->toContain('gateway');
    });

    it('rejects a backwards date range and non-admins', function () {
        $this->actingAs($this->admin)
            ->get(route('tutoring.admin.reports.ledger', ['from' => '2026-02-01', 'to' => '2026-01-01']))
            ->assertSessionHasErrors('to');

        $this->actingAs($this->student)->get(route('tutoring.admin.reports.ledger'))->assertRedirect();
    });
});

it('seeds a demo marketplace whose books balance', function () {
    $this->seed(TutorBookingDemoSeeder::class);

    expect(Booking::count())->toBeGreaterThan(20)
        ->and(Review::count())->toBe(10);

    $this->artisan('tutoring:reconcile')->assertSuccessful();
});
