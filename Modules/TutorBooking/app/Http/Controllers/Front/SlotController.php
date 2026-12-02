<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Modules\TutorBooking\Http\Requests\SlotsRequest;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\SlotService;
use Modules\TutorBooking\Support\Slot;

/**
 * Bookable slots for a tutor, polled by the profile page.
 */
class SlotController extends Controller
{
    public function __construct(private readonly SlotService $slots) {}

    public function index(SlotsRequest $request, string $slug): JsonResponse
    {
        $profile = TutorProfile::query()
            ->with(['availabilityRules', 'availabilityExceptions'])
            ->approved()
            ->where('slug', $slug)
            ->firstOrFail();

        $timezone = $request->validated('timezone');
        $duration = (int) $request->validated('duration');
        $today = CarbonImmutable::now($timezone)->toDateString();

        $response = [
            'timezone' => $timezone,
            'duration' => $duration,
            'counts' => $this->slots->dayCounts(
                $profile,
                $request->validated('from') ?? $today,
                (int) ($request->validated('days') ?? 7),
                $duration,
                $timezone,
            ),
        ];

        if ($date = $request->validated('date')) {
            $response['date'] = $date;
            $response['slots'] = array_map(
                fn (Slot $slot) => $slot->toArray(),
                $this->slots->forDay($profile, $date, $duration, $timezone),
            );
        }

        return response()->json($response);
    }
}
