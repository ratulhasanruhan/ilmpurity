<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Services\ReviewService;

/**
 * Moderation: hide a review from the public (and from the tutor's rating).
 */
class ReviewController extends Controller
{
    public function __construct(private readonly ReviewService $reviews) {}

    public function index(Request $request): Response
    {
        $paginator = Review::query()
            ->with(['profile.user:id,name', 'student:id,name'])
            ->when($request->query('status') === Review::HIDDEN, fn ($query) => $query->where('status', Review::HIDDEN))
            ->latest('id')
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('TutorBooking/admin/reviews', [
            'reviews' => $paginator->through(fn (Review $review) => [
                'id' => $review->id,
                'rating' => $review->rating,
                'comment' => $review->comment,
                'reply' => $review->reply,
                'status' => $review->status,
                'tutor' => $review->profile->user->name,
                'student' => $review->student->name,
                'created_at' => $review->created_at->utc()->toIso8601ZuluString(),
            ]),
            'status' => $request->query('status'),
        ]);
    }

    public function visibility(Request $request, Review $review): RedirectResponse
    {
        $data = $request->validate(['visible' => ['required', 'boolean']]);

        $this->reviews->setVisibility($review, (bool) $data['visible']);

        return back()->with('success', $data['visible'] ? 'The review is visible again.' : 'The review was hidden.');
    }
}
