<?php

namespace Modules\TutorBooking\Http\Controllers\Tutor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\LedgerService;
use Modules\TutorBooking\Services\TutoringSettings;

/**
 * What a tutor has earned, what is still waiting to be released, and where to
 * withdraw it.
 */
class EarningsController extends Controller
{
    public function __construct(
        private readonly LedgerService $ledger,
        private readonly TutoringSettings $settings,
    ) {}

    public function index(Request $request): Response
    {
        $user = $request->user();
        $profile = TutorProfile::query()->where('user_id', $user->id)->first();

        $waiting = $profile === null ? collect() : Booking::query()
            ->with(['student:id,name', 'subject:id,name'])
            ->where('profile_id', $profile->id)
            ->where('status', BookingStatus::Completed->value)
            ->whereNull('released_at')
            ->where('price_minor', '>', 0)
            ->orderBy('release_at')
            ->limit(50)
            ->get();

        $recent = $profile === null ? collect() : Booking::query()
            ->with(['student:id,name'])
            ->where('profile_id', $profile->id)
            ->whereNotNull('released_at')
            ->latest('released_at')
            ->limit(20)
            ->get();

        $commission = $this->settings->commissionPercent();
        $currency = app('system')?->fields['selling_currency'] ?? 'USD';

        return Inertia::render('TutorBooking/tutor/earnings', [
            'isTutor' => $profile !== null,
            'currency' => $currency,
            'released' => $this->ledger->releasedEarningsMinor($user->id) / 100,
            'commissionPercent' => $commission,
            'waiting' => $waiting->map(fn (Booking $booking) => [
                'uuid' => $booking->uuid,
                'student' => $booking->student->name,
                'amount' => round($booking->price_minor * (1 - $commission / 100)) / 100,
                'release_at' => $booking->release_at?->utc()->toIso8601ZuluString(),
            ])->values(),
            'recent' => $recent->map(fn (Booking $booking) => [
                'uuid' => $booking->uuid,
                'student' => $booking->student->name,
                'amount' => ($booking->tutor_net_minor ?? 0) / 100,
                'released_at' => $booking->released_at->utc()->toIso8601ZuluString(),
            ])->values(),
            'payoutsUrl' => route('payouts.index', [], false),
        ]);
    }
}
