<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\BookingEvent;
use Modules\TutorBooking\Models\RescheduleRequest;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\TutoringSettings;

uses(RefreshDatabase::class);

beforeEach(function () {
    seedRenderableSystem(['selling_tax' => 5]);
    Notification::fake();

    $this->tutor = bookableTutor();
    $this->student = User::factory()->create(['role' => 'student']);
    $this->slot = nextWeekdaySlot(10);
    $this->query = fn (array $extra = []) => array_merge([
        'starts_at' => $this->slot->toIso8601ZuluString(),
        'duration' => 60,
    ], $extra);
});

describe('review page', function () {
    it('sends guests to log in', function () {
        $this->get(route('tutoring.bookings.create', [$this->tutor->slug, ...($this->query)()]))->assertRedirect();
    });

    it('sends unverified users to verify their email first', function () {
        $unverified = User::factory()->create(['role' => 'student', 'email_verified_at' => null]);

        $this->actingAs($unverified)->get(route('tutoring.bookings.create', [$this->tutor->slug, ...($this->query)()]))->assertRedirect();
    });

    it('shows the slot, the price and the rules to a student', function () {
        $this->actingAs($this->student)->get(route('tutoring.bookings.create', [$this->tutor->slug, ...($this->query)()]))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/front/bookings/create', false)
                ->where('slot.duration', 60)
                ->where('slot.starts_at', $this->slot->toIso8601ZuluString())
                ->where('quote.price', 60)
                ->where('quote.tax_rate', 5)
                ->where('booking.approvalMode', 'auto')
                ->has('subjects', 1)
            );
    });

    it('sends the student back to the profile when the slot has gone', function () {
        $this->actingAs($this->student)->get(route('tutoring.bookings.create', [$this->tutor->slug, ...($this->query)(['starts_at' => nextWeekdaySlot(3)->toIso8601ZuluString()])]))
            ->assertRedirect(route('tutoring.tutors.show', $this->tutor->slug))
            ->assertSessionHas('error');
    });

    it('rejects a session length that is not offered', function () {
        $this->actingAs($this->student)->get(route('tutoring.bookings.create', [$this->tutor->slug, ...($this->query)(['duration' => 47])]))
            ->assertSessionHasErrors('duration');
    });

    it('does not show an unapproved tutor', function () {
        $pending = TutorProfile::factory()->pending()->create();

        $this->actingAs($this->student)->get(route('tutoring.bookings.create', [$pending->slug, ...($this->query)()]))->assertNotFound();
    });
});

describe('starting and paying', function () {
    it('holds the slot and goes to checkout', function () {
        $response = $this->actingAs($this->student)->post(route('tutoring.bookings.store', $this->tutor->slug), ($this->query)(['notes' => 'Algebra']));

        $booking = Booking::firstOrFail();

        $response->assertRedirect(route('tutoring.checkout.show', $booking));

        expect($booking->status)->toBe(BookingStatus::Held)
            ->and($booking->student_id)->toBe($this->student->id)
            ->and($booking->student_notes)->toBe('Algebra');
    });

    it('explains when the time was taken', function () {
        Booking::factory()->startingAt($this->slot)->create(['profile_id' => $this->tutor->id]);

        $this->actingAs($this->student)->post(route('tutoring.bookings.store', $this->tutor->slug), ($this->query)())
            ->assertRedirect(route('tutoring.tutors.show', $this->tutor->slug))
            ->assertSessionHas('error');

        expect(Booking::where('student_id', $this->student->id)->count())->toBe(0);
    });

    it('shows the checkout with a link to the payment gateways', function () {
        $this->actingAs($this->student)->post(route('tutoring.bookings.store', $this->tutor->slug), ($this->query)());
        $booking = Booking::firstOrFail();

        $this->actingAs($this->student)->get(route('tutoring.checkout.show', $booking))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/front/checkout', false)
                ->where('booking.uuid', $booking->uuid)
                ->where('isFree', false)
                ->where('payUrl', route('payments.index', ['from' => 'web', 'item' => 'tutor_booking', 'id' => $booking->uuid]))
                ->whereNot('booking.hold_expires_at', null)
            );
    });

    it('keeps checkout private', function () {
        $booking = Booking::factory()->held()->create(['profile_id' => $this->tutor->id]);

        $this->actingAs($this->student)->get(route('tutoring.checkout.show', $booking))->assertNotFound();
    });

    it('sends guests to log in before checkout', function () {
        $booking = Booking::factory()->held()->create(['profile_id' => $this->tutor->id]);

        $this->get(route('tutoring.checkout.show', $booking))->assertRedirect();
    });

    it('sends the student away from an expired reservation', function () {
        $booking = Booking::factory()->held()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);
        $booking->update(['hold_expires_at' => now()->subMinute()]);

        $this->actingAs($this->student)->get(route('tutoring.checkout.show', $booking))
            ->assertRedirect(route('tutoring.tutors.show', $this->tutor->slug))
            ->assertSessionHas('error');
    });

    it('sends the student to the booking once it is paid', function () {
        $booking = Booking::factory()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $this->actingAs($this->student)->get(route('tutoring.checkout.show', $booking))->assertRedirect(route('tutoring.bookings.show', $booking));
    });

    it('confirms a free booking without payment', function () {
        app(TutoringSettings::class)->update(['money' => ['free_first_session' => true]]);

        $this->actingAs($this->student)->post(route('tutoring.bookings.store', $this->tutor->slug), ($this->query)());
        $booking = Booking::firstOrFail();

        $this->actingAs($this->student)->get(route('tutoring.checkout.show', $booking))
            ->assertInertia(fn ($page) => $page->where('isFree', true));

        $this->actingAs($this->student)->post(route('tutoring.checkout.free', $booking))
            ->assertRedirect(route('tutoring.bookings.show', $booking));

        expect($booking->fresh()->status)->toBe(BookingStatus::Confirmed);
    });

    it('will not confirm a paid booking for free', function () {
        $booking = Booking::factory()->held()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $this->actingAs($this->student)->post(route('tutoring.checkout.free', $booking))->assertSessionHas('error');

        expect($booking->fresh()->status)->toBe(BookingStatus::Held);
    });
});

describe('viewing bookings', function () {
    beforeEach(function () {
        $this->booking = Booking::factory()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);
    });

    it('lists a student’s bookings grouped by when they are', function () {
        Booking::factory()->startingAt(now()->subDays(3))->create(['student_id' => $this->student->id]);
        Booking::factory()->held()->create(['student_id' => $this->student->id]);

        $this->actingAs($this->student)->get(route('tutoring.bookings.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/front/bookings/index', false)
                ->has('upcoming', 1)->has('past', 1)->has('unpaid', 1)
            );
    });

    it('shows a booking to its student, its tutor and an admin', function (string $who) {
        $viewer = match ($who) {
            'student' => $this->student,
            'tutor' => $this->tutor->user,
            'admin' => User::factory()->create(['role' => 'admin']),
        };

        $this->actingAs($viewer)->get(route('tutoring.bookings.show', $this->booking))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/front/bookings/show', false)
                ->where('booking.uuid', $this->booking->uuid)
                ->where('booking.role', $who)
            );
    })->with(['student', 'tutor', 'admin']);

    it('hides a booking from everyone else', function () {
        $this->actingAs(User::factory()->create(['role' => 'student']))->get(route('tutoring.bookings.show', $this->booking))->assertNotFound();
        $this->actingAs(User::factory()->create(['role' => 'instructor']))->get(route('tutoring.bookings.show', $this->booking))->assertNotFound();
    });

    it('tells each person what they may do', function () {
        $this->actingAs($this->student)->get(route('tutoring.bookings.show', $this->booking))
            ->assertInertia(fn ($page) => $page->where('can.cancel', true)->where('can.respond', false)->where('can.reschedule', false)->where('refundIfCancelled', 100));

        $this->actingAs($this->tutor->user)->get(route('tutoring.bookings.show', $this->booking))
            ->assertInertia(fn ($page) => $page->where('can.cancel', true)->where('can.reschedule', true));
    });

    it('never exposes the counterpart’s email', function () {
        $props = json_encode($this->actingAs($this->student)->get(route('tutoring.bookings.show', $this->booking))->viewData('page')['props']);

        expect($props)->not->toContain($this->tutor->user->email);
    });
});

describe('cancelling', function () {
    it('lets the student cancel and records the refund share', function () {
        $booking = Booking::factory()->startingAt(now()->addHours(5))->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $this->actingAs($this->student)->post(route('tutoring.bookings.cancel', $booking), ['reason' => 'Clash'])
            ->assertRedirect(route('tutoring.bookings.show', $booking));

        expect($booking->fresh()->status)->toBe(BookingStatus::Cancelled)
            ->and($booking->fresh()->refund_percent)->toBe(0)
            ->and($booking->fresh()->cancel_reason)->toBe('Clash');
    });

    it('lets the tutor cancel with a full refund', function () {
        $booking = Booking::factory()->startingAt(now()->addHours(5))->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.cancel', $booking))->assertRedirect();

        expect($booking->fresh()->cancelled_by)->toBe('tutor')->and($booking->fresh()->refund_percent)->toBe(100);
    });

    it('does not let outsiders cancel, or touch a finished booking', function () {
        $booking = Booking::factory()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $this->actingAs(User::factory()->create(['role' => 'student']))->post(route('tutoring.bookings.cancel', $booking))->assertNotFound();

        $booking->update(['status' => BookingStatus::Completed]);
        $this->actingAs($this->student)->post(route('tutoring.bookings.cancel', $booking))->assertNotFound();

        expect($booking->fresh()->status)->toBe(BookingStatus::Completed);
    });
});

describe('the tutor’s requests', function () {
    beforeEach(function () {
        $this->request = Booking::factory()->pendingApproval()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);
    });

    it('lets the tutor accept', function () {
        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.accept', $this->request))->assertSessionHas('success');

        expect($this->request->fresh()->status)->toBe(BookingStatus::Confirmed);
    });

    it('lets the tutor decline with a reason, and needs one', function () {
        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.decline', $this->request), [])->assertSessionHasErrors('reason');
        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.decline', $this->request), ['reason' => 'Fully booked'])->assertSessionHas('success');

        expect($this->request->fresh()->status)->toBe(BookingStatus::Cancelled)->and($this->request->fresh()->refund_percent)->toBe(100);
    });

    it('does not let the student or a stranger answer a request', function () {
        $this->actingAs($this->student)->post(route('tutoring.bookings.accept', $this->request))->assertNotFound();
        $this->actingAs(User::factory()->create(['role' => 'instructor']))->post(route('tutoring.bookings.decline', $this->request), ['reason' => 'Nope'])->assertNotFound();

        expect($this->request->fresh()->status)->toBe(BookingStatus::PendingApproval);
    });

    it('shows the tutor their requests, upcoming and past sessions', function () {
        Booking::factory()->create(['profile_id' => $this->tutor->id]);
        Booking::factory()->status(BookingStatus::Completed)->startingAt(now()->subDays(2))->create(['profile_id' => $this->tutor->id]);

        $this->actingAs($this->tutor->user)->get(route('tutoring.tutor.bookings.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('TutorBooking/tutor/bookings', false)
                ->has('requests', 1)->has('upcoming', 1)->has('past', 1)
            );
    });

    it('keeps students out of the tutor dashboard', function () {
        $this->actingAs($this->student)->get(route('tutoring.tutor.bookings.index'))->assertRedirect();
    });
});

describe('rescheduling', function () {
    beforeEach(function () {
        $this->booking = Booking::factory()->startingAt($this->slot)->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);
    });

    it('lets the tutor propose and the student accept', function () {
        $new = $this->slot->addHours(2);

        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.reschedule', $this->booking), ['starts_at' => $new->toIso8601ZuluString(), 'reason' => 'Dentist'])
            ->assertSessionHas('success');

        $request = RescheduleRequest::firstOrFail();

        $this->actingAs($this->student)->get(route('tutoring.bookings.show', $this->booking))
            ->assertInertia(fn ($page) => $page->where('can.answerReschedule', true)->where('reschedule.open', true));

        $this->actingAs($this->student)->post(route('tutoring.reschedules.respond', $request), ['accept' => true])->assertSessionHas('success');

        expect($this->booking->fresh()->starts_at->equalTo($new))->toBeTrue();
    });

    it('does not let the student propose, or a stranger answer', function () {
        $this->actingAs($this->student)->post(route('tutoring.bookings.reschedule', $this->booking), ['starts_at' => $this->slot->addHours(2)->toIso8601ZuluString()])->assertNotFound();

        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.reschedule', $this->booking), ['starts_at' => $this->slot->addHours(2)->toIso8601ZuluString()]);
        $request = RescheduleRequest::firstOrFail();

        $this->actingAs($this->tutor->user)->post(route('tutoring.reschedules.respond', $request), ['accept' => true])->assertNotFound();
        $this->actingAs(User::factory()->create(['role' => 'student']))->post(route('tutoring.reschedules.respond', $request), ['accept' => true])->assertNotFound();
    });

    it('explains why a proposal was refused', function () {
        $this->actingAs($this->tutor->user)->post(route('tutoring.bookings.reschedule', $this->booking), ['starts_at' => nextWeekdaySlot(20)->toIso8601ZuluString()])
            ->assertSessionHas('error');

        expect(RescheduleRequest::count())->toBe(0);
    });
});

describe('calendar export', function () {
    it('gives the booking as a valid calendar file', function () {
        $booking = Booking::factory()->startingAt($this->slot)->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $response = $this->actingAs($this->student)->get(route('tutoring.bookings.calendar', $booking))->assertOk();
        $body = $response->getContent();

        expect($response->headers->get('Content-Type'))->toContain('text/calendar')
            ->and($response->headers->get('Content-Disposition'))->toContain('.ics')
            ->and($body)->toStartWith("BEGIN:VCALENDAR\r\n")
            ->toContain('DTSTART:'.$this->slot->format('Ymd\THis\Z'))
            ->toContain('DTEND:'.$this->slot->addHour()->format('Ymd\THis\Z'))
            ->toContain('UID:'.$booking->uuid)
            ->toContain('STATUS:CONFIRMED')
            ->toEndWith("END:VCALENDAR\r\n");

        foreach (explode("\r\n", rtrim($body)) as $line) {
            expect(strlen($line))->toBeLessThanOrEqual(75);
        }
    });

    it('is only for the people in the booking', function () {
        $booking = Booking::factory()->create(['profile_id' => $this->tutor->id, 'student_id' => $this->student->id]);

        $this->actingAs(User::factory()->create(['role' => 'student']))->get(route('tutoring.bookings.calendar', $booking))->assertNotFound();
    });
});

it('shows readable reasons in the booking history', function () {
    $booking = Booking::factory()->create(['status' => BookingStatus::Completed]);
    BookingEvent::create(['booking_id' => $booking->id, 'from_status' => 'confirmed', 'to_status' => 'completed', 'actor_type' => 'system', 'reason' => 'session_completed']);

    $this->actingAs($booking->student)->get(route('tutoring.bookings.show', $booking))
        ->assertInertia(fn ($page) => $page->where('timeline.0.reason', 'Session held'));
});
