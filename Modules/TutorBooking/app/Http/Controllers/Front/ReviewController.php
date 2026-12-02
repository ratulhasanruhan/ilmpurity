<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Modules\TutorBooking\Exceptions\BookingException;
use Modules\TutorBooking\Http\Requests\StoreReviewRequest;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Services\ReviewService;

/**
 * Students review a finished session; tutors reply to what was written.
 */
class ReviewController extends Controller
{
    public function __construct(private readonly ReviewService $reviews) {}

    public function store(StoreReviewRequest $request, Booking $booking): RedirectResponse
    {
        abort_unless($request->user()->can('view', $booking), 404);

        try {
            $this->reviews->create(
                $booking,
                $request->user(),
                $request->integer('rating'),
                $request->validated('comment'),
                $request->has('would_rebook') ? $request->boolean('would_rebook') : null,
            );
        } catch (BookingException $exception) {
            return back()->with('error', $exception->getMessage());
        }

        return back()->with('success', 'Thank you for your review.');
    }

    public function reply(Request $request, Review $review): RedirectResponse
    {
        $data = $request->validate(['reply' => ['required', 'string', 'min:2', 'max:1000']]);

        abort_unless($review->profile->user_id === $request->user()->id, 404);

        $this->reviews->reply($review, $request->user(), $data['reply']);

        return back()->with('success', 'Your reply was posted.');
    }
}
