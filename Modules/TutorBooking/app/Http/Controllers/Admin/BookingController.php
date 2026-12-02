<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\BookingStatus;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Http\Requests\ReasonRequest;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Services\BookingLifecycleService;

/**
 * Every booking on the platform, with filters, and the power to cancel one.
 */
class BookingController extends Controller
{
    public function __construct(private readonly BookingLifecycleService $lifecycle) {}

    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'status' => ['nullable', 'in:'.implode(',', array_column(BookingStatus::cases(), 'value'))],
            'q' => ['nullable', 'string', 'max:100'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date'],
        ]);

        $paginator = Booking::query()
            ->with(['student:id,name', 'profile.user:id,name'])
            ->when($filters['status'] ?? null, fn ($query, $status) => $query->where('status', $status))
            ->when($filters['from'] ?? null, fn ($query, $from) => $query->whereDate('starts_at', '>=', $from))
            ->when($filters['to'] ?? null, fn ($query, $to) => $query->whereDate('starts_at', '<=', $to))
            ->when($filters['q'] ?? null, function ($query, $term) {
                $like = '%'.addcslashes($term, '%_\\').'%';

                $query->where(fn ($inner) => $inner
                    ->whereHas('student', fn ($student) => $student->where('name', 'like', $like))
                    ->orWhereHas('profile.user', fn ($tutor) => $tutor->where('name', 'like', $like)));
            })
            ->latest('starts_at')
            ->paginate(25)
            ->withQueryString();

        return Inertia::render('TutorBooking/admin/bookings', [
            'bookings' => $paginator->through(fn (Booking $booking) => [
                'uuid' => $booking->uuid,
                'status' => $booking->status->value,
                'status_label' => $booking->status->label(),
                'student' => $booking->student->name,
                'tutor' => $booking->profile->user->name,
                'starts_at' => $booking->starts_at->utc()->toIso8601ZuluString(),
                'duration_min' => $booking->duration_min,
                'price' => $booking->price_minor / 100,
                'currency' => $booking->currency,
                'can_cancel' => ! $booking->status->isFinal(),
            ]),
            'filters' => $filters,
            'statuses' => array_map(fn (BookingStatus $status) => ['value' => $status->value, 'label' => $status->label()], BookingStatus::cases()),
        ]);
    }

    public function cancel(ReasonRequest $request, Booking $booking): RedirectResponse
    {
        try {
            $this->lifecycle->cancel($booking, $request->user(), 'admin', $request->validated('reason'));
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'The booking was cancelled and the student refunded.');
    }
}
