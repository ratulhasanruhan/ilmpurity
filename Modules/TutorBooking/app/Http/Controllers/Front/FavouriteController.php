<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Models\Favourite;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Support\TutorPresenter;

class FavouriteController extends Controller
{
    public function index(Request $request): Response
    {
        $profiles = TutorProfile::query()
            ->approved()
            ->whereIn('id', Favourite::query()->where('user_id', $request->user()->id)->select('profile_id'))
            ->with(['user:id,name,photo', 'subjects:id,name'])
            ->get();

        return Inertia::render('TutorBooking/front/favourites', [
            'tutors' => $profiles->map(fn (TutorProfile $profile) => TutorPresenter::card($profile, true))->values(),
            'currency' => app('system')?->fields['selling_currency'] ?? 'USD',
        ]);
    }

    public function toggle(Request $request, string $slug): RedirectResponse
    {
        $profile = TutorProfile::query()->approved()->where('slug', $slug)->firstOrFail();

        // You cannot favourite yourself.
        abort_if($profile->user_id === $request->user()->id, 403);

        $existing = Favourite::query()->where('user_id', $request->user()->id)->where('profile_id', $profile->id);

        if ($existing->exists()) {
            $existing->delete();
        } else {
            Favourite::query()->firstOrCreate(['user_id' => $request->user()->id, 'profile_id' => $profile->id]);
        }

        return back();
    }
}
