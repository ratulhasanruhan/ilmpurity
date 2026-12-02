<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Recording;
use Modules\TutorBooking\Notifications\SessionReminderNotification;
use Modules\TutorBooking\Services\RecordingService;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Tick\SendRemindersTask;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedRenderableSystem();

    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);

    $this->booking = fn (array $attributes = []) => Booking::factory()->create(array_merge([
        'student_id' => $this->student->id,
        'profile_id' => $this->tutor->id,
    ], $attributes));
});

describe('reminders', function () {
    it('reminds both people a day ahead, once', function () {
        Notification::fake();
        $booking = ($this->booking)(['starts_at' => now()->addHours(20), 'ends_at' => now()->addHours(21)]);

        $task = app(SendRemindersTask::class);

        expect($task->run(now()->toImmutable()))->toBe(1)
            ->and($task->run(now()->toImmutable()))->toBe(0);

        Notification::assertSentTo($this->student, SessionReminderNotification::class);
        Notification::assertSentTo($this->tutor->user, SessionReminderNotification::class);
        expect($booking->fresh()->reminded_24h_at)->not->toBeNull();
    });

    it('sends the one-hour reminder later, and not a second day-ahead one', function () {
        Notification::fake();
        $booking = ($this->booking)(['starts_at' => now()->addMinutes(40), 'ends_at' => now()->addMinutes(100)]);

        app(SendRemindersTask::class)->run(now()->toImmutable());

        Notification::assertSentToTimes($this->student, SessionReminderNotification::class, 1);
        expect($booking->fresh()->reminded_1h_at)->not->toBeNull()
            ->and($booking->fresh()->reminded_24h_at)->not->toBeNull();
    });

    it('sends nothing for far-off, unconfirmed or past sessions', function () {
        Notification::fake();
        ($this->booking)(['starts_at' => now()->addDays(5), 'ends_at' => now()->addDays(5)->addHour()]);
        ($this->booking)(['status' => BookingStatus::PendingApproval, 'starts_at' => now()->addHours(5), 'ends_at' => now()->addHours(6)]);
        ($this->booking)(['starts_at' => now()->subHour(), 'ends_at' => now()->addMinutes(1)]);

        expect(app(SendRemindersTask::class)->run(now()->toImmutable()))->toBe(0);
        Notification::assertNothingSent();
    });
});

describe('recordings', function () {
    it('needs the student to agree before the session, and only then', function () {
        $service = app(RecordingService::class);
        $booking = ($this->booking)();

        $service->setConsent($booking, $this->student, true);
        expect($booking->fresh()->recording_consent_at)->not->toBeNull();

        $service->setConsent($booking->fresh(), $this->student, false);
        expect($booking->fresh()->recording_consent_at)->toBeNull()
            ->and(fn () => $service->setConsent($booking, $this->tutor->user, true))->toThrow(BookingException::class)
            ->and(fn () => $service->setConsent(($this->booking)(['starts_at' => now()->subMinute(), 'ends_at' => now()->addHour()]), $this->student, true))
            ->toThrow(BookingException::class, 'before the session');
    });

    it('lets the tutor add a link after a completed, consented session', function () {
        $booking = ($this->booking)(['status' => BookingStatus::Completed, 'recording_consent_at' => now()->subDay()]);

        $recording = app(RecordingService::class)->add($booking, $this->tutor->user, 'https://youtu.be/abc123');

        expect($recording->source)->toBe('youtube')
            ->and(app(RecordingService::class)->add($booking, $this->tutor->user, 'https://example.com/v/1')->source)->toBe('link');
    });

    it('refuses without consent, before completion, for strangers, or an insecure link', function () {
        $service = app(RecordingService::class);
        $noConsent = ($this->booking)(['status' => BookingStatus::Completed]);
        $notDone = ($this->booking)(['recording_consent_at' => now()]);
        $ok = ($this->booking)(['status' => BookingStatus::Completed, 'recording_consent_at' => now()]);

        expect(fn () => $service->add($noConsent, $this->tutor->user, 'https://youtu.be/x'))->toThrow(BookingException::class, 'did not agree')
            ->and(fn () => $service->add($notDone, $this->tutor->user, 'https://youtu.be/x'))->toThrow(BookingException::class, 'completed')
            ->and(fn () => $service->add($ok, $this->student, 'https://youtu.be/x'))->toThrow(BookingException::class, 'Only the tutor')
            ->and(fn () => $service->add($ok, $this->tutor->user, 'http://youtu.be/x'))->toThrow(BookingException::class, 'https');
    });

    it('works over HTTP and keeps recordings away from outsiders', function () {
        $booking = ($this->booking)(['status' => BookingStatus::Completed, 'recording_consent_at' => now()]);

        $this->actingAs($this->tutor->user)
            ->post(route('tutoring.recordings.store', $booking), ['url' => 'https://youtu.be/abc'])
            ->assertRedirect();

        $recording = Recording::firstOrFail();

        $this->actingAs($this->student)->get(route('tutoring.bookings.show', $booking))
            ->assertOk()->assertInertia(fn ($page) => $page->has('recording.items', 1)->where('recording.items.0.can_remove', false));

        $this->actingAs(User::factory()->create(['role' => 'student']))
            ->delete(route('tutoring.recordings.destroy', $recording))->assertNotFound();

        $this->actingAs($this->student)->delete(route('tutoring.recordings.destroy', $recording))->assertRedirect();
        expect(Recording::count())->toBe(1);

        $this->actingAs($this->tutor->user)->delete(route('tutoring.recordings.destroy', $recording))->assertRedirect();
        expect(Recording::count())->toBe(0);
    });

    it('can be switched off by the admin', function () {
        app(TutoringSettings::class)->update(['recordings' => ['enabled' => false]]);

        expect(fn () => app(RecordingService::class)->setConsent(($this->booking)(), $this->student, true))
            ->toThrow(BookingException::class, 'not available');
    });
});
