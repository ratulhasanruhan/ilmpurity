<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\RescheduleStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Http\Requests\BookingSlotRequest;
use Modules\TutorBooking\Http\Requests\ReasonRequest;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Payments\TutorBookingPayable;
use Modules\TutorBooking\Services\BookingLifecycleService;
use Modules\TutorBooking\Services\BookingService;
use Modules\TutorBooking\Services\CalendarExportService;
use Modules\TutorBooking\Services\LedgerService;
use Modules\TutorBooking\Services\PricingService;
use Modules\TutorBooking\Services\RecordingService;
use Modules\TutorBooking\Services\RefundPolicy;
use Modules\TutorBooking\Services\SessionService;
use Modules\TutorBooking\Services\SlotService;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Support\BookingPresenter;
use Modules\TutorBooking\Support\Slot;
use Modules\TutorBooking\Support\TutorPresenter;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

/**
 * A student's side of a booking: review the slot, hold it, pay, and manage it.
 */
class BookingController extends Controller
{
    public function __construct(
        private readonly BookingService $bookings,
        private readonly BookingLifecycleService $lifecycle,
        private readonly PricingService $pricing,
        private readonly SlotService $slots,
        private readonly RefundPolicy $refunds,
        private readonly CalendarExportService $calendar,
        private readonly TutoringSettings $settings,
        private readonly SessionService $sessions,
        private readonly RecordingService $recordings,
        private readonly LedgerService $ledger,
    ) {}

    /**
     * Review the chosen slot before holding it. Guests are sent to log in and
     * come straight back here, because the slot travels in the URL.
     */
    public function create(BookingSlotRequest $request, string $slug): Response|RedirectResponse
    {
        $profile = $this->approvedProfile($slug);
        $start = CarbonImmutable::parse($request->validated('starts_at'))->utc();
        $duration = (int) $request->validated('duration');

        $open = collect($this->slots->between($profile, $start, $start->addSecond(), $duration))
            ->first(fn (Slot $slot) => $slot->start->equalTo($start));

        if ($open === null) {
            return redirect()->route('tutoring.tutors.show', $slug)
                ->with('error', 'That time is no longer available. Please pick another.');
        }

        $subjects = $profile->subjects;
        $subject = $subjects->count() === 1 ? $subjects->first() : $subjects->firstWhere('id', $request->integer('subject_id'));
        $quote = $this->pricing->quote($profile, $duration, $subject, $request->user());

        if ($quote->priceMinor <= 0 && ! $quote->isFreeFirst) {
            return redirect()->route('tutoring.tutors.show', $slug)
                ->with('error', 'This tutor has not opened bookings yet.');
        }

        return Inertia::render('TutorBooking/front/bookings/create', [
            'tutor' => TutorPresenter::card($profile),
            'slot' => [
                'starts_at' => $open->start->toIso8601ZuluString(),
                'ends_at' => $open->end->toIso8601ZuluString(),
                'duration' => $duration,
            ],
            'subjects' => $subjects->map(fn ($item) => ['id' => $item->id, 'name' => $item->name])->values(),
            'subjectId' => $subject?->id,
            'quote' => [
                'price' => $quote->priceMinor / 100,
                'list_price' => $quote->listPriceMinor / 100,
                'is_trial' => $quote->isTrial,
                'is_free_first' => $quote->isFreeFirst,
                'currency' => $quote->currency,
                'tax_rate' => (float) (app('system')->fields['selling_tax'] ?? 0),
            ],
            'booking' => [
                'approvalMode' => ($profile->booking_mode ?: $this->settings->approvalMode()->value),
                'holdMinutes' => $this->settings->holdMinutes(),
            ],
        ]);
    }

    public function store(BookingSlotRequest $request, string $slug): RedirectResponse
    {
        $profile = $this->approvedProfile($slug);

        if ($profile->hourly_rate_minor <= 0) {
            return redirect()->route('tutoring.tutors.show', $slug)
                ->with('error', 'This tutor has not opened bookings yet.');
        }

        try {
            $booking = $this->bookings->start(
                $request->user(),
                $profile,
                CarbonImmutable::parse($request->validated('starts_at')),
                (int) $request->validated('duration'),
                $request->filled('subject_id') ? (int) $request->validated('subject_id') : null,
                $request->validated('notes'),
            );
        } catch (BookingException $exception) {
            return redirect()->route('tutoring.tutors.show', $slug)->with('error', $exception->getMessage());
        }

        return redirect()->route('tutoring.checkout.show', $booking);
    }

    public function checkout(Request $request, Booking $booking): Response|RedirectResponse
    {
        $this->authorizeStudent($request, $booking);

        if ($booking->status !== BookingStatus::Held) {
            return redirect()->route('tutoring.bookings.show', $booking);
        }

        if ($booking->isHoldExpired()) {
            return redirect()->route('tutoring.tutors.show', $booking->profile->slug)
                ->with('error', 'Your reservation expired. Please choose a time again.');
        }

        $booking->load(['profile.user', 'student', 'subject', 'groupSession']);

        return Inertia::render('TutorBooking/front/checkout', [
            'booking' => BookingPresenter::summary($booking, $request->user()),
            'isFree' => $booking->price_minor === 0,
            'payUrl' => route('payments.index', ['from' => 'web', 'item' => TutorBookingPayable::TYPE, 'id' => $booking->uuid]),
            'credit' => [
                'balance' => $this->ledger->creditMinor($request->user()->id) / 100,
                'covers' => $booking->price_minor > 0
                    && $this->ledger->creditMinor($request->user()->id) >= $booking->price_minor + $booking->expectedTaxMinor(),
            ],
            'approvalMode' => $booking->approval_mode,
            'taxRate' => (float) (app('system')->fields['selling_tax'] ?? 0),
        ]);
    }

    public function payWithCredit(Request $request, Booking $booking): RedirectResponse
    {
        $this->authorizeStudent($request, $booking);

        try {
            $this->lifecycle->markPaidWithCredit($booking, $request->user());
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return redirect()->route('tutoring.bookings.show', $booking)->with('success', 'Your session is booked.');
    }

    public function confirmFree(Request $request, Booking $booking): RedirectResponse
    {
        $this->authorizeStudent($request, $booking);

        try {
            $this->lifecycle->confirmFree($booking);
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return redirect()->route('tutoring.bookings.show', $booking)->with('success', 'Your session is booked.');
    }

    public function index(Request $request): Response
    {
        $bookings = Booking::query()
            ->with(['profile.user', 'student', 'subject', 'groupSession'])
            ->where('student_id', $request->user()->id)
            ->where('status', '!=', BookingStatus::Held->value)
            ->orderByDesc('starts_at')
            ->get();

        $held = Booking::query()
            ->with(['profile.user', 'student', 'subject', 'groupSession'])
            ->where('student_id', $request->user()->id)
            ->where('status', BookingStatus::Held->value)
            ->where('hold_expires_at', '>', now())
            ->get();

        $present = fn ($collection) => $collection->map(fn (Booking $booking) => BookingPresenter::summary($booking, $request->user()))->values();

        [$upcoming, $past] = $bookings->partition(fn (Booking $booking) => $booking->ends_at->isFuture()
            && $booking->status !== BookingStatus::Cancelled);

        return Inertia::render('TutorBooking/front/bookings/index', [
            'credit' => $this->ledger->creditMinor($request->user()->id) / 100,
            'currency' => app('system')?->fields['selling_currency'] ?? 'USD',
            'unpaid' => $present($held),
            'upcoming' => $present($upcoming->sortBy('starts_at')),
            'past' => $present($past),
        ]);
    }

    public function show(Request $request, Booking $booking): Response
    {
        $user = $request->user();

        abort_unless($user->can('view', $booking), 404);

        $booking->load(['profile.user', 'student', 'subject', 'groupSession', 'events.actor']);
        $reschedule = $booking->rescheduleRequests()->first();
        $role = BookingPresenter::summary($booking, $user)['role'];

        return Inertia::render('TutorBooking/front/bookings/show', [
            'booking' => BookingPresenter::summary($booking, $user),
            'notes' => $booking->student_notes,
            'cancelReason' => $booking->cancel_reason,
            'cancelledBy' => $booking->cancelled_by,
            'refundPercent' => $booking->refund_percent,
            'can' => [
                'cancel' => $user->can('cancel', $booking),
                'respond' => $user->can('respondToRequest', $booking),
                'reschedule' => $user->can('reschedule', $booking),
                'answerReschedule' => $user->can('answerReschedule', $booking),
                'join' => $user->can('join', $booking),
                'review' => $user->can('review', $booking),
                'pay' => $booking->status === BookingStatus::Held && ! $booking->isHoldExpired() && $user->can('pay', $booking),
            ],
            // What cancelling right now would refund, for the confirmation text.
            'refundIfCancelled' => $booking->status->isFinal() ? null : $this->refunds->percentFor($booking, $role === 'admin' ? 'admin' : $role),
            'reschedule' => $reschedule && $reschedule->status === RescheduleStatus::Pending ? [
                'id' => $reschedule->id,
                'new_starts_at' => $reschedule->new_starts_at->utc()->toIso8601ZuluString(),
                'new_ends_at' => $reschedule->new_ends_at->utc()->toIso8601ZuluString(),
                'reason' => $reschedule->reason,
                'expires_at' => $reschedule->expires_at->utc()->toIso8601ZuluString(),
                'open' => $reschedule->isPending(),
            ] : null,
            'timeline' => $booking->events->map(fn ($event) => [
                'status' => $event->to_status->label(),
                'reason' => BookingPresenter::reasonLabel($event->reason),
                'actor' => $event->actor_type,
                'at' => $event->created_at->utc()->toIso8601ZuluString(),
            ])->values(),
            'room' => [
                'isOpen' => $this->sessions->isOpen($booking),
                'opensAt' => $this->sessions->opensAt($booking)->utc()->toIso8601ZuluString(),
            ],
            'review' => $booking->review ? [
                'id' => $booking->review->id,
                'rating' => $booking->review->rating,
                'comment' => $booking->review->comment,
                'reply' => $booking->review->reply,
                'can_reply' => $role === 'tutor',
            ] : null,
            'recording' => [
                'enabled' => $this->recordings->enabled(),
                'consent' => $booking->recording_consent_at !== null,
                'canConsent' => $role === 'student' && $this->recordings->enabled()
                    && in_array($booking->status, [BookingStatus::PendingApproval, BookingStatus::Confirmed], true)
                    && $booking->starts_at->isFuture(),
                'canAdd' => $role === 'tutor' && $this->recordings->enabled()
                    && $booking->recording_consent_at !== null && $booking->status === BookingStatus::Completed,
                'items' => $booking->recordings()->get()->map(fn ($recording) => [
                    'id' => $recording->id,
                    'url' => $recording->url,
                    'source' => $recording->source,
                    'can_remove' => $role === 'tutor',
                ])->all(),
            ],
            'calendarUrl' => route('tutoring.bookings.calendar', $booking),
            'durations' => $this->settings->durations(),
        ]);
    }

    /**
     * Log the arrival, then send the visitor to the session room.
     */
    public function join(Request $request, Booking $booking): SymfonyResponse|RedirectResponse
    {
        abort_unless($request->user()->can('join', $booking), 404);

        try {
            return Inertia::location($this->sessions->join($booking, $request->user()));
        } catch (BookingException $exception) {
            return redirect()->route('tutoring.bookings.show', $booking)->with('error', $exception->getMessage());
        }
    }

    public function cancel(ReasonRequest $request, Booking $booking): RedirectResponse
    {
        $user = $request->user();

        abort_unless($user->can('cancel', $booking), 404);

        $actor = $booking->isStudent($user) ? 'student' : ($booking->isTutor($user) ? 'tutor' : 'admin');

        try {
            $this->lifecycle->cancel($booking, $user, $actor, $request->validated('reason'));
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return redirect()->route('tutoring.bookings.show', $booking)->with('success', 'The session was cancelled.');
    }

    public function calendar(Request $request, Booking $booking): HttpResponse
    {
        abort_unless($request->user()->can('view', $booking), 404);

        return response($this->calendar->ics($booking), 200, [
            'Content-Type' => 'text/calendar; charset=utf-8',
            'Content-Disposition' => 'attachment; filename="session-'.substr($booking->uuid, 0, 8).'.ics"',
        ]);
    }

    private function approvedProfile(string $slug): TutorProfile
    {
        return TutorProfile::query()
            ->with(['user:id,name,photo', 'subjects', 'availabilityRules', 'availabilityExceptions'])
            ->approved()
            ->where('slug', $slug)
            ->firstOrFail();
    }

    private function authorizeStudent(Request $request, Booking $booking): void
    {
        abort_unless($booking->isStudent($request->user()), 404);
    }
}
