<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Attendance;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Services\ReviewService;
use Modules\TutorBooking\Services\SessionService;
use Modules\TutorBooking\Tick\FinishSessionsTask;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedSystemSetting();
    Notification::fake();

    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);

    $this->booking = fn (array $attributes = []) => Booking::factory()->create(array_merge([
        'student_id' => $this->student->id,
        'profile_id' => $this->tutor->id,
        'starts_at' => now()->addMinutes(5),
        'ends_at' => now()->addMinutes(65),
    ], $attributes));
});

describe('joining a session', function () {
    it('lets both participants in once the room has opened, and logs them', function () {
        $booking = ($this->booking)();
        $sessions = app(SessionService::class);

        $studentUrl = $sessions->join($booking, $this->student);
        $tutorUrl = $sessions->join($booking->fresh(), $this->tutor->user);

        expect($studentUrl)->toStartWith('https://meet.jit.si/tutoring-')
            ->and($tutorUrl)->toBe($studentUrl)
            ->and(Attendance::count())->toBe(2)
            ->and($booking->fresh()->meeting_provider)->toBe('jitsi');
    });

    it('counts a rejoin without adding a second attendance', function () {
        $booking = ($this->booking)();

        app(SessionService::class)->join($booking, $this->student);
        app(SessionService::class)->join($booking->fresh(), $this->student);

        expect(Attendance::count())->toBe(1)
            ->and(Attendance::first()->joins)->toBe(2);
    });

    it('keeps the room closed before the early-join window', function () {
        $booking = ($this->booking)(['starts_at' => now()->addHour(), 'ends_at' => now()->addHours(2)]);

        app(SessionService::class)->join($booking, $this->student);
    })->throws(BookingException::class, 'opens a few minutes');

    it('closes the room when the session is over', function () {
        $booking = ($this->booking)(['starts_at' => now()->subHours(2), 'ends_at' => now()->subHour()]);

        app(SessionService::class)->join($booking, $this->student);
    })->throws(BookingException::class, 'ended');

    it('gives each booking its own unguessable room', function () {
        $a = ($this->booking)();
        $b = ($this->booking)(['starts_at' => now()->addMinutes(6), 'ends_at' => now()->addMinutes(66)]);

        $sessions = app(SessionService::class);

        expect($sessions->join($a, $this->student))->not->toBe($sessions->join($b, $this->student));
    });

    it('redirects participants to the room over HTTP and refuses strangers', function () {
        $booking = ($this->booking)();

        $this->actingAs($this->student)->get(route('tutoring.bookings.join', $booking))
            ->assertRedirectContains('https://meet.jit.si/tutoring-');

        $this->actingAs(User::factory()->create(['role' => 'student']))
            ->get(route('tutoring.bookings.join', $booking))
            ->assertNotFound();
    });
});

describe('finishing sessions', function () {
    it('completes a session the tutor attended and counts it', function () {
        $booking = ($this->booking)(['starts_at' => now()->subHours(2), 'ends_at' => now()->subHour()]);
        Attendance::create(['booking_id' => $booking->id, 'user_id' => $this->tutor->user_id, 'role' => 'tutor', 'first_joined_at' => now()->subHours(2), 'last_joined_at' => now()->subHours(2)]);

        $handled = app(FinishSessionsTask::class)->run(now()->toImmutable());

        expect($handled)->toBe(1)
            ->and($booking->fresh()->status)->toBe(BookingStatus::Completed)
            ->and($booking->fresh()->completed_at)->not->toBeNull()
            ->and($this->tutor->fresh()->sessions_completed)->toBe(1);
    });

    it('pays the tutor even when the student never came', function () {
        $booking = ($this->booking)(['starts_at' => now()->subHours(2), 'ends_at' => now()->subHour()]);
        Attendance::create(['booking_id' => $booking->id, 'user_id' => $this->tutor->user_id, 'role' => 'tutor', 'first_joined_at' => now()->subHours(2), 'last_joined_at' => now()->subHours(2)]);

        app(FinishSessionsTask::class)->run(now()->toImmutable());

        expect($booking->fresh()->status)->toBe(BookingStatus::Completed)
            ->and($booking->fresh()->refund_percent)->toBeNull();
    });

    it('refunds in full when the tutor never joined', function () {
        $booking = ($this->booking)(['starts_at' => now()->subHours(2), 'ends_at' => now()->subHour()]);

        app(FinishSessionsTask::class)->run(now()->toImmutable());

        $booking->refresh();

        expect($booking->status)->toBe(BookingStatus::Cancelled)
            ->and($booking->refund_percent)->toBe(100)
            ->and($booking->cancelled_by)->toBe('system')
            ->and($this->tutor->fresh()->sessions_completed)->toBe(0);
    });

    it('leaves sessions that are still running alone, and is safe to repeat', function () {
        ($this->booking)();
        $over = ($this->booking)(['starts_at' => now()->subHours(3), 'ends_at' => now()->subHours(2)]);

        $task = app(FinishSessionsTask::class);

        expect($task->run(now()->toImmutable()))->toBe(1)
            ->and($task->run(now()->toImmutable()))->toBe(0)
            ->and($over->fresh()->status)->toBe(BookingStatus::Cancelled);
    });
});

describe('reviews', function () {
    beforeEach(function () {
        $this->done = fn () => ($this->booking)([
            'status' => BookingStatus::Completed,
            'starts_at' => now()->subHours(3),
            'ends_at' => now()->subHours(2),
        ]);
    });

    it('lets the student review a completed session and updates the rating', function () {
        $review = app(ReviewService::class)->create(($this->done)(), $this->student, 4, '  Clear explanations  ');

        expect($review->comment)->toBe('Clear explanations')
            ->and($this->tutor->fresh()->rating_count)->toBe(1)
            ->and((float) $this->tutor->fresh()->rating_avg)->toBe(4.0);
    });

    it('averages across reviews', function () {
        $service = app(ReviewService::class);
        $service->create(($this->done)(), $this->student, 5, null);
        $service->create(($this->done)(), $this->student, 2, null);

        expect((float) $this->tutor->fresh()->rating_avg)->toBe(3.5)
            ->and($this->tutor->fresh()->rating_count)->toBe(2);
    });

    it('refuses a second review, a stranger, or an unfinished session', function () {
        $service = app(ReviewService::class);
        $done = ($this->done)();
        $service->create($done, $this->student, 5, null);

        expect(fn () => $service->create($done, $this->student, 5, null))->toThrow(BookingException::class, 'already')
            ->and(fn () => $service->create(($this->done)(), User::factory()->create(['role' => 'student']), 5, null))->toThrow(BookingException::class, 'Only the student')
            ->and(fn () => $service->create(($this->booking)(), $this->student, 5, null))->toThrow(BookingException::class, 'completed');
    });

    it('lets only the tutor reply', function () {
        $service = app(ReviewService::class);
        $review = $service->create(($this->done)(), $this->student, 5, 'Great');

        $service->reply($review, $this->tutor->user, 'Thank you!');

        expect($review->fresh()->reply)->toBe('Thank you!')
            ->and(fn () => $service->reply($review, $this->student, 'Hi'))->toThrow(BookingException::class);
    });

    it('drops a hidden review from the rating and brings it back when restored', function () {
        $service = app(ReviewService::class);
        $service->create(($this->done)(), $this->student, 5, null);
        $review = $service->create(($this->done)(), $this->student, 1, 'Rude');

        $service->setVisibility($review, false);
        expect((float) $this->tutor->fresh()->rating_avg)->toBe(5.0)
            ->and($this->tutor->fresh()->rating_count)->toBe(1);

        $service->setVisibility($review->fresh(), true);
        expect((float) $this->tutor->fresh()->rating_avg)->toBe(3.0);
    });

    it('rebuilds drifted ratings from the reviews', function () {
        Review::factory()->create(['profile_id' => $this->tutor->id, 'rating' => 4]);
        $this->tutor->update(['rating_avg' => 1, 'rating_count' => 99]);

        $this->artisan('tutoring:rebuild-ratings')->assertSuccessful();

        expect((float) $this->tutor->fresh()->rating_avg)->toBe(4.0)
            ->and($this->tutor->fresh()->rating_count)->toBe(1);
    });

    it('works over HTTP: student reviews, tutor replies, admin hides', function () {
        $done = ($this->done)();

        $this->actingAs($this->student)
            ->post(route('tutoring.reviews.store', $done), ['rating' => 5, 'comment' => 'Super'])
            ->assertRedirect();

        $review = Review::firstOrFail();

        $this->actingAs($this->tutor->user)
            ->post(route('tutoring.reviews.reply', $review), ['reply' => 'Thanks'])
            ->assertRedirect();

        $this->actingAs($this->student)
            ->post(route('tutoring.reviews.reply', $review), ['reply' => 'Nope'])
            ->assertNotFound();

        $this->actingAs(User::factory()->create(['role' => 'admin']))
            ->put(route('tutoring.admin.reviews.visibility', $review), ['visible' => false])
            ->assertRedirect();

        expect($review->fresh()->status)->toBe(Review::HIDDEN)
            ->and($review->fresh()->reply)->toBe('Thanks');
    });

    it('validates the rating', function () {
        $this->actingAs($this->student)
            ->post(route('tutoring.reviews.store', ($this->done)()), ['rating' => 9])
            ->assertSessionHasErrors('rating');
    });
});
