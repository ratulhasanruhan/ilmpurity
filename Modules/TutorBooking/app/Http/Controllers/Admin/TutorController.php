<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\TutorStatus;
use Modules\TutorBooking\Http\Requests\RejectTutorRequest;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\TutorModerationService;
use Modules\TutorBooking\Services\TutorProfileService;

class TutorController extends Controller
{
    public function __construct(
        private readonly TutorModerationService $moderation,
        private readonly TutorProfileService $profiles,
    ) {}

    public function index(Request $request): Response
    {
        $status = $request->query('status');
        $search = trim((string) $request->query('search', ''));

        $tutors = TutorProfile::query()
            ->with(['user:id,name,email,photo', 'subjects:id,name'])
            ->when(in_array($status, TutorStatus::values(), true), fn ($query) => $query->where('status', $status))
            ->when($search !== '', function ($query) use ($search) {
                $like = '%'.addcslashes($search, '%_\\').'%';

                $query->whereHas('user', fn ($user) => $user->where('name', 'like', $like)->orWhere('email', 'like', $like));
            })
            ->latest('updated_at')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (TutorProfile $profile) => [
                'id' => $profile->id,
                'slug' => $profile->slug,
                'name' => $profile->user->name,
                'email' => $profile->user->email,
                'headline' => $profile->headline,
                'status' => $profile->status->value,
                'hourly_rate' => $profile->hourlyRate(),
                'subjects' => $profile->subjects->pluck('name')->all(),
                'submitted_at' => $profile->submitted_at?->toIso8601String(),
                'rejection_reason' => $profile->rejection_reason,
                'verified' => $profile->verified_at !== null,
                'featured' => $profile->isFeatured(),
                'completeness' => $this->profiles->completeness($profile)['percent'],
            ]);

        $counts = TutorProfile::query()->selectRaw('status, COUNT(*) as total')->groupBy('status')->pluck('total', 'status');

        return Inertia::render('TutorBooking/admin/tutors', [
            'tutors' => $tutors,
            'counts' => collect(TutorStatus::values())->mapWithKeys(fn (string $value) => [$value => (int) ($counts[$value] ?? 0)]),
            'filter' => ['status' => $status, 'search' => $search],
        ]);
    }

    public function approve(TutorProfile $profile): RedirectResponse
    {
        return $this->attempt(fn () => $this->moderation->approve($profile), 'Tutor approved.');
    }

    public function reject(RejectTutorRequest $request, TutorProfile $profile): RedirectResponse
    {
        return $this->attempt(fn () => $this->moderation->reject($profile, $request->validated('reason')), 'Application rejected.');
    }

    public function suspend(TutorProfile $profile): RedirectResponse
    {
        return $this->attempt(fn () => $this->moderation->suspend($profile), 'Tutor suspended.');
    }

    public function reinstate(TutorProfile $profile): RedirectResponse
    {
        return $this->attempt(fn () => $this->moderation->reinstate($profile), 'Tutor reinstated.');
    }

    public function feature(Request $request, TutorProfile $profile): RedirectResponse
    {
        $this->moderation->setFeatured($profile, $request->boolean('featured'));

        return back()->with('success', 'Featured status updated.');
    }

    public function verify(Request $request, TutorProfile $profile): RedirectResponse
    {
        $this->moderation->setVerified($profile, $request->boolean('verified'));

        return back()->with('success', 'Verification updated.');
    }

    private function attempt(callable $action, string $success): RedirectResponse
    {
        try {
            $action();
        } catch (ValidationException $exception) {
            return back()->with('error', collect($exception->errors())->flatten()->first());
        }

        return back()->with('success', $success);
    }
}
