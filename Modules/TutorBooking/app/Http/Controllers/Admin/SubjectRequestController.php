<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\SubjectRequestStatus;
use Modules\TutorBooking\Http\Requests\ReplyToSubjectRequestRequest;
use Modules\TutorBooking\Models\SubjectRequest;

class SubjectRequestController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->query('status');

        $requests = SubjectRequest::query()
            ->with('user:id,name,email')
            ->when(in_array($status, SubjectRequestStatus::values(), true), fn ($query) => $query->where('status', $status))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('TutorBooking/admin/subject-requests', [
            'requests' => $requests,
            'statuses' => SubjectRequestStatus::values(),
            'filter' => $status,
        ]);
    }

    public function update(ReplyToSubjectRequestRequest $request, SubjectRequest $subjectRequest): RedirectResponse
    {
        $subjectRequest->update($request->validated());

        return back()->with('success', 'Request updated.');
    }
}
