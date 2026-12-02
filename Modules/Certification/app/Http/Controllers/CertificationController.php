<?php

namespace Modules\Certification\Http\Controllers;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Modules\Certification\Services\CertificationService;

class CertificationController extends Controller
{
    public function __construct(protected CertificationService $certificationService) {}

    /**
     * Display the certificate download page for a specific course.
     */
    public function show($courseId)
    {
        return Inertia::render('student/certificate/show', [
            'courseId' => $courseId,
            'certificateTemplate' => $this->certificationService->getActiveCertificateTemplate('course'),
        ]);
    }
}
