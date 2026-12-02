<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\LedgerService;

/**
 * The admin's view of the money: account totals, whether the books balance,
 * and a refund for sessions that were already paid out.
 */
class FinanceController extends Controller
{
    public function __construct(private readonly LedgerService $ledger) {}

    public function index(Request $request): Response
    {
        $paginator = Booking::query()
            ->with(['student:id,name', 'profile.user:id,name'])
            ->whereHas('ledgerEntries')
            ->withExists(['ledgerEntries as clawed_back' => fn ($query) => $query->where('type', 'clawback')])
            ->latest('id')
            ->paginate(20);

        $unbalanced = $this->ledger->unbalancedBookings();

        return Inertia::render('TutorBooking/admin/finance', [
            'currency' => app('system')?->fields['selling_currency'] ?? 'USD',
            'accounts' => collect($this->ledger->accountTotals())->map(fn (int $total) => $total / 100)->all(),
            'balanced' => $unbalanced === [] && array_sum($this->ledger->accountTotals()) === 0,
            'unbalancedCount' => count($unbalanced),
            'bookings' => $paginator->through(fn (Booking $booking) => [
                'uuid' => $booking->uuid,
                'status' => $booking->status->label(),
                'student' => $booking->student->name,
                'tutor' => $booking->profile->user->name,
                'price' => $booking->price_minor / 100,
                'tax' => $booking->tax_minor / 100,
                'commission' => ($booking->commission_minor ?? 0) / 100,
                'tutor_net' => ($booking->tutor_net_minor ?? 0) / 100,
                'released' => $booking->released_at !== null,
                'clawed_back' => (bool) $booking->clawed_back,
            ]),
        ]);
    }

    public function clawback(Request $request, Booking $booking): RedirectResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'min:3', 'max:300']]);

        try {
            $this->ledger->clawback($booking, $request->user(), $data['reason']);
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'The student was refunded as credit and the tutor charged back.');
    }
}
