<?php

namespace Modules\TutorBooking\Http\Controllers\Front;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Modules\TutorBooking\Http\Requests\SubmitSubjectRequestRequest;
use Modules\TutorBooking\Models\SubjectRequest;

class SubjectRequestController extends Controller
{
    public function store(SubmitSubjectRequestRequest $request): RedirectResponse
    {
        $user = $request->user();

        SubjectRequest::create([
            'user_id' => $user?->id,
            'name' => $request->validated('name') ?? $user->name,
            'email' => $request->validated('email') ?? $user->email,
            'subject_name' => $request->validated('subject_name'),
            'details' => $request->validated('details'),
        ]);

        return back()->with('success', 'Thanks! We will look for a tutor who teaches it.');
    }
}
