<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\SubjectCategory;

class SubjectController extends Controller
{
    public function index(): Response
    {
        $categories = SubjectCategory::query()
            ->active()
            ->ordered()
            ->with(['subjects' => fn ($query) => $query->active()->withCount([
                'profiles as tutors_count' => fn ($profiles) => $profiles->where('status', TutorStatus::Approved->value),
            ])])
            ->get()
            ->map(fn (SubjectCategory $category) => [
                'name' => $category->name,
                'slug' => $category->slug,
                'subjects' => $category->subjects->map(fn (Subject $subject) => [
                    'name' => $subject->name,
                    'slug' => $subject->slug,
                    'tutors_count' => $subject->tutors_count,
                ])->all(),
            ])
            ->filter(fn (array $category) => $category['subjects'] !== [])
            ->values();

        return Inertia::render('TutorBooking/front/subjects/index', ['categories' => $categories]);
    }

    /**
     * A subject page is the directory filtered to that subject.
     */
    public function show(string $slug): RedirectResponse
    {
        $subject = Subject::query()->active()->where('slug', $slug)->firstOrFail();

        return redirect()->route('tutoring.tutors.index', ['subject' => $subject->slug]);
    }
}
