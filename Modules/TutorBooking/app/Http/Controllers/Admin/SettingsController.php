<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Enums\ApprovalMode;
use Modules\TutorBooking\Http\Requests\UpdateTutoringSettingsRequest;
use Modules\TutorBooking\Services\TickService;
use Modules\TutorBooking\Services\TutoringSettings;

class SettingsController extends Controller
{
    public function __construct(
        private readonly TutoringSettings $settings,
        private readonly TickService $tick,
    ) {}

    public function edit(): Response
    {
        return Inertia::render('TutorBooking/admin/settings', [
            'settings' => $this->settings->all(),
            'options' => [
                'durations' => UpdateTutoringSettingsRequest::ALLOWED_DURATIONS,
                'approvalModes' => ApprovalMode::values(),
            ],
            'tick' => [
                'lastRun' => $this->tick->lastRun(),
            ],
        ]);
    }

    public function update(UpdateTutoringSettingsRequest $request): RedirectResponse
    {
        $this->settings->update($request->settings());

        return back()->with('success', 'Tutoring settings saved.');
    }

    public function runTick(): RedirectResponse
    {
        $report = $this->tick->run('manual');

        return back()->with(
            $report->errors === [] ? 'success' : 'error',
            $report->errors === []
                ? 'Tutoring tasks ran successfully.'
                : 'Some tutoring tasks failed: '.implode(', ', array_keys($report->errors)),
        );
    }
}
