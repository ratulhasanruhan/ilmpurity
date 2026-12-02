<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Recording;
use Modules\TutorBooking\Services\RecordingService;

class RecordingController extends Controller
{
    public function __construct(private readonly RecordingService $recordings) {}

    public function consent(Request $request, Booking $booking): RedirectResponse
    {
        abort_unless($request->user()->can('view', $booking), 404);

        $data = $request->validate(['allowed' => ['required', 'boolean']]);

        try {
            $this->recordings->setConsent($booking, $request->user(), (bool) $data['allowed']);
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', $data['allowed'] ? 'You agreed to a recording.' : 'Recording is off for this session.');
    }

    public function store(Request $request, Booking $booking): RedirectResponse
    {
        abort_unless($request->user()->can('view', $booking), 404);

        $data = $request->validate(['url' => ['required', 'url', 'max:500']]);

        try {
            $this->recordings->add($booking, $request->user(), $data['url']);
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'The recording was added.');
    }

    public function destroy(Request $request, Recording $recording): RedirectResponse
    {
        abort_unless($request->user()->can('view', $recording->booking), 404);

        try {
            $this->recordings->remove($recording, $request->user());
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'The recording was removed.');
    }
}
