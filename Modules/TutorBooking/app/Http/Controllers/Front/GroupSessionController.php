<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\GroupSessionStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\GroupSession;
use Modules\TutorBooking\Services\GroupSessionService;
use Modules\TutorBooking\Support\GroupSessionPresenter;

/**
 * A student's side of group sessions: browse, view, and buy a seat.
 */
class GroupSessionController extends Controller
{
    public function __construct(private readonly GroupSessionService $sessions) {}

    public function index(Request $request): Response
    {
        $sessions = GroupSession::query()
            ->with(['profile.user:id,name,photo', 'subject'])
            ->bookable()
            ->orderBy('starts_at')
            ->get()
            ->filter(fn (GroupSession $session) => $session->seatsLeft() > 0)
            ->map(fn (GroupSession $session) => GroupSessionPresenter::card($session))
            ->values();

        return Inertia::render('TutorBooking/front/group-sessions/index', [
            'sessions' => $sessions,
            'currency' => app('system')?->fields['selling_currency'] ?? 'BDT',
        ]);
    }

    public function show(Request $request, GroupSession $session): Response
    {
        $session->load(['profile.user:id,name,photo', 'subject']);

        // Past or finished sessions are only visible to participants and admins.
        $viewer = $request->user();
        $isParticipant = $viewer !== null && $session->bookings()->where('student_id', $viewer->id)->exists();
        $isOwner = $viewer !== null && $viewer->id === $session->profile->user_id;
        $isAdmin = $viewer?->role === 'admin';

        abort_unless(
            in_array($session->status, [GroupSessionStatus::Open, GroupSessionStatus::Confirmed], true)
            || $isParticipant || $isOwner || $isAdmin,
            404
        );

        return Inertia::render('TutorBooking/front/group-sessions/show', [
            'session' => GroupSessionPresenter::detail($session, $viewer),
            'currency' => app('system')?->fields['selling_currency'] ?? 'BDT',
        ]);
    }

    public function book(Request $request, GroupSession $session): RedirectResponse
    {
        try {
            $booking = $this->sessions->bookSeat($request->user(), $session, $request->input('notes'));
        } catch (BookingException $exception) {
            return redirect()->route('tutoring.group-sessions.show', $session)->with('error', $exception->getMessage());
        }

        return redirect()->route('tutoring.checkout.show', $booking);
    }
}
