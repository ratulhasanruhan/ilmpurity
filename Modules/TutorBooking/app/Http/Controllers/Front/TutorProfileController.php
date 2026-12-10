<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Models\Favourite;
use Modules\TutorBooking\Models\Review;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Support\GroupSessionPresenter;
use Modules\TutorBooking\Support\TutorPresenter;

class TutorProfileController extends Controller
{
    public function __construct(private readonly TutoringSettings $settings) {}

    public function show(Request $request, string $slug): Response
    {
        $profile = TutorProfile::query()
            ->with(['user:id,name,photo', 'subjects.category', 'credentials'])
            ->where('slug', $slug)
            ->firstOrFail();

        $viewer = $request->user();
        $isOwner = $viewer !== null && $viewer->id === $profile->user_id;

        // Only approved tutors are public; owners and admins may preview the rest.
        abort_unless($profile->isApproved() || $isOwner || $viewer?->role === 'admin', 404);

        $detail = TutorPresenter::detail($profile, $viewer
            ? Favourite::query()->where('user_id', $viewer->id)->where('profile_id', $profile->id)->exists()
            : false);

        $siteName = app('system')?->fields['name'] ?? config('app.name');
        $description = $profile->headline ?: 'Book online sessions with '.$profile->user->name;

        return Inertia::render('TutorBooking/front/tutors/show', [
            'tutor' => $detail,
            'groupSessions' => $profile->groupSessions()
                ->with('subject')
                ->bookable()
                ->get()
                ->filter(fn ($session) => $session->seatsLeft() > 0)
                ->map(fn ($session) => GroupSessionPresenter::card($session))
                ->values(),
            'booking' => [
                'durations' => $this->settings->durations(),
                'defaultDuration' => $this->settings->defaultDuration(),
                'approvalMode' => $this->settings->approvalMode()->value,
                'maxAdvanceDays' => $this->settings->maxAdvanceDays(),
            ],
            'reviews' => $profile->isApproved() ? Review::query()->visible()
                ->where('profile_id', $profile->id)->with('student:id,name')->latest('id')->limit(10)->get()
                ->map(fn (Review $review) => [
                    'id' => $review->id,
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'reply' => $review->reply,
                    'student' => $review->student->name,
                    'created_at' => $review->created_at->utc()->toIso8601ZuluString(),
                ])->all() : [],
            'courses' => $profile->instructor?->courses()
                ->approved()
                ->latest('id')
                ->get(['id', 'instructor_id', 'title', 'slug', 'thumbnail', 'price', 'discount_price', 'level', 'course_category_id'])
                ->map(fn ($course) => [
                    'id' => $course->id,
                    'title' => $course->title,
                    'slug' => $course->slug,
                    'thumbnail' => $course->thumbnail,
                    'price' => $course->price,
                    'discount_price' => $course->discount_price,
                    'level' => $course->level,
                ])->all() ?? [],
            'students' => $profile->instructor_id
                ? DB::table('course_enrollments')
                    ->join('courses', 'courses.id', '=', 'course_enrollments.course_id')
                    ->where('courses.instructor_id', $profile->instructor_id)
                    ->distinct()
                    ->count('course_enrollments.user_id')
                : 0,
            'currency' => app('system')?->fields['selling_currency'] ?? 'USD',
            'isOwner' => $isOwner,
            'isPublished' => $profile->isApproved(),
        ])->withViewData([
            'metaTitle' => $profile->user->name.' - Online tutor | '.$siteName,
            'metaDescription' => $description,
            'ogTitle' => $profile->user->name.' - Online tutor',
            'ogDescription' => $description,
            'ogImage' => $profile->user->photo ?? '',
            'ogType' => 'profile',
        ]);
    }
}
