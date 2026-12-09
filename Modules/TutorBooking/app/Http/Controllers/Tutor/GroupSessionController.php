<?php

namespace Modules\TutorBooking\Http\Controllers\Tutor;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Http\Requests\StoreGroupSessionRequest;
use Modules\TutorBooking\Models\GroupSession;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\GroupSessionService;
use Modules\TutorBooking\Support\GroupSessionPresenter;

/**
 * The tutor's side: create, edit and cancel their own group sessions, and
 * see who bought a seat.
 */
class GroupSessionController extends Controller
{
    public function __construct(private readonly GroupSessionService $sessions) {}

    public function index(Request $request): Response
    {
        $profile = $this->profile($request);

        $sessions = $profile === null ? collect() : $profile->groupSessions()
            ->with(['subject'])
            ->orderByDesc('starts_at')
            ->get()
            ->map(function (GroupSession $session) {
                return GroupSessionPresenter::card($session) + [
                    'students' => $session->bookings()
                        ->whereIn('status', [BookingStatus::Confirmed->value, BookingStatus::Completed->value, BookingStatus::PendingApproval->value])
                        ->with('student:id,name,photo,email')
                        ->get()
                        ->map(fn ($booking) => [
                            'uuid' => $booking->uuid,
                            'name' => $booking->student->name,
                            'email' => $booking->student->email,
                            'status' => $booking->status->value,
                        ])->all(),
                    'editable' => $session->paidSeats() === 0
                        && in_array($session->status->value, ['open', 'confirmed'], true),
                    'cancellable' => in_array($session->status->value, ['open', 'confirmed'], true),
                ];
            })->values();

        return Inertia::render('TutorBooking/tutor/group-sessions', [
            'sessions' => $sessions,
            'subjects' => $profile?->subjects->map(fn ($subject) => ['id' => $subject->id, 'name' => $subject->name])->values() ?? [],
            'hasProfile' => $profile !== null,
            'currency' => app('system')?->fields['selling_currency'] ?? 'BDT',
        ]);
    }

    public function store(StoreGroupSessionRequest $request): RedirectResponse
    {
        $profile = $this->profile($request);

        try {
            abort_if($profile === null, 404);
            $this->sessions->create($profile, $request->validated() + [
                'currency' => app('system')?->fields['selling_currency'] ?? 'BDT',
            ]);
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Group session created.');
    }

    public function update(StoreGroupSessionRequest $request, GroupSession $session): RedirectResponse
    {
        $this->authorizeOwner($request, $session);

        try {
            $this->sessions->update($session, $request->validated());
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Session updated.');
    }

    public function cancel(Request $request, GroupSession $session): RedirectResponse
    {
        $this->authorizeOwner($request, $session);

        try {
            $this->sessions->cancel($session, $request->user(), 'tutor', $request->input('reason') ?: 'Cancelled by the tutor.');
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Session cancelled. Paid seats are marked for refund.');
    }

    private function profile(Request $request): ?TutorProfile
    {
        return TutorProfile::query()->where('user_id', $request->user()->id)->with('subjects')->first();
    }

    private function authorizeOwner(Request $request, GroupSession $session): void
    {
        $profile = $this->profile($request);

        abort_unless($profile !== null && $session->profile_id === $profile->id, 404);
    }
}
