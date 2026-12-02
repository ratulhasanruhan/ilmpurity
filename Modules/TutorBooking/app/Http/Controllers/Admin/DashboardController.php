<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\LedgerEntry;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\LedgerService;
use Modules\TutorBooking\Services\TickService;

/**
 * The tutoring overview: how the marketplace did in the last 30 days, and
 * whether the background work that keeps it correct is running.
 */
class DashboardController extends Controller
{
    public const DAYS = 30;

    public function __construct(
        private readonly TickService $tick,
        private readonly LedgerService $ledger,
    ) {}

    public function index(): Response
    {
        $since = now()->subDays(self::DAYS);
        $recent = fn () => Booking::query()->where('created_at', '>=', $since);

        $unbalanced = $this->ledger->unbalancedBookings();

        return Inertia::render('TutorBooking/admin/dashboard', [
            'days' => self::DAYS,
            'currency' => app('system')?->fields['selling_currency'] ?? 'USD',
            'tutors' => [
                'approved' => TutorProfile::query()->where('status', TutorStatus::Approved->value)->count(),
                'pending' => TutorProfile::query()->where('status', TutorStatus::Pending->value)->count(),
                'suspended' => TutorProfile::query()->where('status', TutorStatus::Suspended->value)->count(),
            ],
            'funnel' => [
                'started' => $recent()->count(),
                'paid' => $recent()->whereNotNull('paid_at')->count(),
                'completed' => $recent()->where('status', BookingStatus::Completed->value)->count(),
                'cancelled' => $recent()->where('status', BookingStatus::Cancelled->value)->whereNotNull('paid_at')->count(),
            ],
            'money' => [
                'volume' => (int) $recent()->whereNotNull('paid_at')->sum('price_minor') / 100,
                'commission' => (int) LedgerEntry::query()
                    ->where('account', LedgerEntry::COMMISSION)->where('created_at', '>=', $since)->sum('amount_minor') / 100,
            ],
            'rating' => [
                'average' => round((float) Review::query()->visible()->avg('rating'), 2),
                'count' => Review::query()->visible()->count(),
            ],
            'health' => [
                'lastTick' => $this->tick->lastRun(),
                'booksBalance' => $unbalanced === [] && array_sum($this->ledger->accountTotals()) === 0,
            ],
        ]);
    }
}
