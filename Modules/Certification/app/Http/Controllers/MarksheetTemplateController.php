<?php

namespace Modules\Certification\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Certification\Http\Requests\MarksheetTemplateRequest;
use Modules\Certification\Models\MarksheetTemplate;
use Modules\Certification\Services\CertificationService;

class MarksheetTemplateController extends Controller
{
    public function __construct(protected CertificationService $certificationService) {}

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $templates = MarksheetTemplate::latest()->get();

        return Inertia::render('Certification/marksheet', [
            'templates' => $templates,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Certification/marksheet-builder');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(MarksheetTemplateRequest $request)
    {
        $this->certificationService->createMarksheetTemplate($request->marksheetData());

        return redirect()
            ->route('marksheet.templates.index')
            ->with('success', 'Marksheet template created successfully!');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $template = MarksheetTemplate::findOrFail($id);

        return Inertia::render('Certification/marksheet-builder', [
            'template' => $template,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(MarksheetTemplateRequest $request, $id)
    {
        $this->certificationService->updateMarksheetTemplate($id, $request->marksheetData());

        return back()->with('success', 'Marksheet template updated successfully!');
    }

    /**
     * Activate a specific template.
     */
    public function activate(Request $request, $id)
    {
        $this->certificationService->activateMarksheetTemplate($id, $request->type);

        return back()->with('success', 'Marksheet template activated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $this->certificationService->deleteMarksheetTemplate($id);

        return back()->with('success', 'Marksheet template deleted successfully!');
    }
}
