<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Models\Favourite;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\TutorSearchService;
use Modules\TutorBooking\Support\TutorPresenter;

class TutorDirectoryController extends Controller
{
    public function __construct(private readonly TutorSearchService $search) {}

    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'q' => ['nullable', 'string', 'max:100'],
            'subject' => ['nullable', 'string', 'max:120'],
            'category' => ['nullable', 'string', 'max:120'],
            'language' => ['nullable', 'string', 'max:40'],
            'min_rate' => ['nullable', 'numeric', 'min:0'],
            'max_rate' => ['nullable', 'numeric', 'min:0'],
            'min_rating' => ['nullable', 'numeric', 'min:0', 'max:5'],
            'sort' => ['nullable', Rule::in(TutorSearchService::SORTS)],
        ]);

        $favouriteIds = $request->user()
            ? Favourite::query()->where('user_id', $request->user()->id)->pluck('profile_id')->all()
            : [];

        return Inertia::render('TutorBooking/front/tutors/index', [
            'tutors' => $this->search->search($filters)->through(
                fn (TutorProfile $profile) => TutorPresenter::card($profile, in_array($profile->id, $favouriteIds, true)),
            ),
            'facets' => $this->search->facets(),
            'filters' => $filters,
            'currency' => app('system')?->fields['selling_currency'] ?? 'USD',
        ]);
    }
}
