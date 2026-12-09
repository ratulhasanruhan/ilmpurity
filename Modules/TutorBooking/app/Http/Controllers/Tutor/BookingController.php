<?php

namespace Modules\TutorBooking\Http\Controllers\Tutor;

use App\Http\Controllers\Controller;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Http\Requests\ProposeRescheduleRequest;
use Modules\TutorBooking\Http\Requests\ReasonRequest;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\RescheduleRequest;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\BookingLifecycleService;
use Modules\TutorBooking\Services\RescheduleService;
use Modules\TutorBooking\Support\BookingPresenter;

/**
 * A tutor's side of their bookings: requests to answer and sessions to run.
 */
class BookingController extends Controller
{
    public function __construct(
        private readonly BookingLifecycleService $lifecycle,
        private readonly RescheduleService $reschedules,
    ) {}

    public function index(Request $request): Response
    {
        $profile = TutorProfile::query()->where('user_id', $request->user()->id)->first();

        $bookings = $profile
            ? Booking::query()
                ->with(['profile.user', 'student', 'subject', 'groupSession'])
                ->where('profile_id', $profile->id)
                ->whereIn('status', [BookingStatus::PendingApproval->value, BookingStatus::Confirmed->value, BookingStatus::Completed->value, BookingStatus::Cancelled->value])
                ->orderByDesc('starts_at')
                ->get()
            : collect();

        $present = fn ($items) => $items->map(fn (Booking $booking) => BookingPresenter::summary($booking, $request->user()))->values();

        $requests = $bookings->where('status', BookingStatus::PendingApproval);
        $upcoming = $bookings->where('status', BookingStatus::Confirmed)->filter(fn (Booking $booking) => $booking->ends_at->isFuture());
        $past = $bookings->reject(fn (Booking $booking) => $requests->contains($booking) || $upcoming->contains($booking));

        return Inertia::render('TutorBooking/tutor/bookings', [
            'isTutor' => $profile !== null,
            'requests' => $present($requests->sortBy('starts_at')),
            'upcoming' => $present($upcoming->sortBy('starts_at')),
            'past' => $present($past),
        ]);
    }

    public function accept(Request $request, Booking $booking): RedirectResponse
    {
        abort_unless($request->user()->can('respondToRequest', $booking), 404);

        try {
            $this->lifecycle->accept($booking, $request->user());
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Booking accepted.');
    }

    public function decline(ReasonRequest $request, Booking $booking): RedirectResponse
    {
        abort_unless($request->user()->can('respondToRequest', $booking), 404);

        try {
            $this->lifecycle->decline($booking, $request->user(), $request->validated('reason'));
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Booking declined and the student refunded.');
    }

    public function reschedule(ProposeRescheduleRequest $request, Booking $booking): RedirectResponse
    {
        abort_unless($request->user()->can('reschedule', $booking), 404);

        try {
            $this->reschedules->propose(
                $booking,
                $request->user(),
                CarbonImmutable::parse($request->validated('starts_at')),
                $request->validated('reason'),
            );
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Proposal sent. The student can accept or decline it.');
    }

    public function respondToReschedule(Request $request, RescheduleRequest $rescheduleRequest): RedirectResponse
    {
        $booking = $rescheduleRequest->booking;

        abort_unless($request->user()->can('answerReschedule', $booking), 404);

        $request->validate(['accept' => ['required', 'boolean']]);

        try {
            $this->reschedules->respond($rescheduleRequest, $request->user(), $request->boolean('accept'));
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', $request->boolean('accept') ? 'The session was moved.' : 'You kept the original time.');
    }
}
