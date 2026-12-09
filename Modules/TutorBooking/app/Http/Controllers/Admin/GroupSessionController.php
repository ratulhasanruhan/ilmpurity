<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Http\Requests\StoreGroupSessionRequest;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\GroupSession;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\GroupSessionService;
use Modules\TutorBooking\Support\GroupSessionPresenter;

/**
 * Admin oversight for group sessions: see them all, create for any tutor,
 * cancel, and track refunds owed to students.
 */
class GroupSessionController extends Controller
{
    public function __construct(private readonly GroupSessionService $sessions) {}

    public function index(Request $request): Response
    {
        $sessions = GroupSession::query()
            ->with(['profile.user:id,name,photo', 'subject'])
            ->orderByDesc('starts_at')
            ->get()
            ->map(fn (GroupSession $session) => GroupSessionPresenter::card($session) + [
                'cancellable' => in_array($session->status->value, ['open', 'confirmed'], true),
            ])->values();

        $refunds = Booking::query()
            ->with(['student:id,name,email', 'profile.user:id,name'])
            ->where('refund_status', 'pending')
            ->whereNotNull('paid_at')
            ->latest('cancelled_at')
            ->get()
            ->map(fn (Booking $booking) => [
                'uuid' => $booking->uuid,
                'student' => $booking->student->name,
                'student_email' => $booking->student->email,
                'tutor' => $booking->profile->user->name,
                'amount' => ($booking->price_minor + $booking->tax_minor) / 100,
                'currency' => $booking->currency,
                'transaction_id' => $booking->payment_transaction_id,
                'cancel_reason' => $booking->cancel_reason,
                'cancelled_at' => $booking->cancelled_at?->utc()->toIso8601ZuluString(),
            ])->values();

        return Inertia::render('TutorBooking/admin/group-sessions', [
            'sessions' => $sessions,
            'refunds' => $refunds,
            'tutors' => TutorProfile::query()->approved()->with('user:id,name')->get()
                ->map(fn (TutorProfile $profile) => ['id' => $profile->id, 'name' => $profile->user->name])->values(),
            'currency' => app('system')?->fields['selling_currency'] ?? 'BDT',
        ]);
    }

    public function store(StoreGroupSessionRequest $request): RedirectResponse
    {
        $profile = TutorProfile::query()->approved()->findOrFail($request->validated('profile_id'));

        try {
            $this->sessions->create($profile, $request->validated() + [
                'currency' => app('system')?->fields['selling_currency'] ?? 'BDT',
            ]);
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Group session created.');
    }

    public function cancel(Request $request, GroupSession $session): RedirectResponse
    {
        try {
            $this->sessions->cancel($session, $request->user(), 'admin', $request->input('reason') ?: 'Cancelled by the platform.');
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Session cancelled. Paid seats are marked for refund.');
    }

    /**
     * The money was returned through the gateway by hand; close the refund.
     */
    public function markRefunded(Request $request, Booking $booking): RedirectResponse
    {
        abort_unless($booking->refund_status === 'pending', 404);

        $booking->update(['refund_status' => 'processed']);

        return back()->with('success', 'Refund marked as processed.');
    }
}
