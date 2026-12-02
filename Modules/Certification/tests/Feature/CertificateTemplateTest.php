<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\Certification\Models\CertificateTemplate;
use Modules\Certification\Support\CertificateTemplateData;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->admin = User::factory()->create(['role' => 'admin']);
});

/**
 * The builder posts `template_data` as a JSON string so multipart form data
 * cannot stringify the numeric font sizes.
 *
 * @param  array<string, mixed>  $overrides
 * @return array<string, mixed>
 */
function templatePayload(array $overrides = []): array
{
    $templateData = array_replace_recursive(
        CertificateTemplateData::default('modern'),
        $overrides['template_data'] ?? []
    );

    return [
        'name' => $overrides['name'] ?? 'Modern Emerald',
        'type' => $overrides['type'] ?? 'course',
        'template_data' => json_encode($templateData),
    ];
}

it('stores a template with a valid version 2 payload', function () {
    $this->actingAs($this->admin)
        ->post(route('certificate.templates.store'), templatePayload([
            'template_data' => [
                'category' => 'training',
                'content' => ['certificateTitle' => 'Certificate of Training'],
            ],
        ]))
        ->assertRedirect(route('certificate.templates.index'));

    $template = CertificateTemplate::firstWhere('name', 'Modern Emerald');

    expect($template)->not->toBeNull()
        ->and($template->template_data['version'])->toBe(CertificateTemplateData::VERSION)
        ->and($template->template_data['design'])->toBe('modern')
        ->and($template->template_data['category'])->toBe('training')
        ->and($template->template_data['content']['certificateTitle'])->toBe('Certificate of Training');
});

it('keeps font sizes as integers through the round trip', function () {
    $this->actingAs($this->admin)
        ->post(route('certificate.templates.store'), templatePayload([
            'template_data' => ['colorScheme' => ['nameFontSize' => 66]],
        ]));

    $scheme = CertificateTemplate::firstWhere('name', 'Modern Emerald')->template_data['colorScheme'];

    expect($scheme['nameFontSize'])->toBe(66)->toBeInt();
});

it('rejects a design that does not exist', function () {
    $this->actingAs($this->admin)
        ->post(route('certificate.templates.store'), templatePayload([
            'template_data' => ['design' => 'holographic'],
        ]))
        ->assertSessionHasErrors('template_data.design');

    expect(CertificateTemplate::count())->toBe(0);
});

it('rejects a category that does not exist', function () {
    $this->actingAs($this->admin)
        ->post(route('certificate.templates.store'), templatePayload([
            'template_data' => ['category' => 'wedding'],
        ]))
        ->assertSessionHasErrors('template_data.category');
});

it('requires a certificate title', function () {
    $payload = CertificateTemplateData::default();
    $payload['content']['certificateTitle'] = '';

    $this->actingAs($this->admin)
        ->post(route('certificate.templates.store'), [
            'name' => 'Untitled',
            'type' => 'course',
            'template_data' => json_encode($payload),
        ])
        ->assertSessionHasErrors('template_data.content.certificateTitle');
});

it('updates an existing template', function () {
    $template = CertificateTemplate::create([
        'name' => 'Classic Gold',
        'type' => 'course',
        'template_data' => CertificateTemplateData::default('classic'),
        'is_active' => true,
    ]);

    $this->actingAs($this->admin)
        ->post(route('certificate.templates.update', $template->id), templatePayload([
            'name' => 'Renamed',
            'template_data' => [
                'design' => 'elegant',
                'content' => ['organization' => 'Acme Academy'],
            ],
        ]));

    $template->refresh();

    expect($template->name)->toBe('Renamed')
        ->and($template->template_data['design'])->toBe('elegant')
        ->and($template->template_data['content']['organization'])->toBe('Acme Academy');
});

it('activating a template only deactivates others of the same type', function () {
    $activeCourse = CertificateTemplate::create([
        'name' => 'Course A',
        'type' => 'course',
        'template_data' => CertificateTemplateData::default(),
        'is_active' => true,
    ]);
    $otherCourse = CertificateTemplate::create([
        'name' => 'Course B',
        'type' => 'course',
        'template_data' => CertificateTemplateData::default(),
        'is_active' => false,
    ]);
    $activeExam = CertificateTemplate::create([
        'name' => 'Exam A',
        'type' => 'exam',
        'template_data' => CertificateTemplateData::default(),
        'is_active' => true,
    ]);

    $this->actingAs($this->admin)
        ->post(route('certificate.templates.activate', $otherCourse->id), ['type' => 'course']);

    expect($otherCourse->refresh()->is_active)->toBeTrue()
        ->and($activeCourse->refresh()->is_active)->toBeFalse()
        ->and($activeExam->refresh()->is_active)->toBeTrue();
});

it('normalizes a legacy row on read', function () {
    $template = CertificateTemplate::create([
        'name' => 'Legacy',
        'type' => 'course',
        'template_data' => [
            'primaryColor' => '#1e40af',
            'secondaryColor' => '#475569',
            'backgroundColor' => '#eff6ff',
            'borderColor' => '#2563eb',
            'titleText' => 'Certificate of Achievement',
            'descriptionText' => 'This certificate is proudly presented to',
            'completionText' => 'for successfully completing the course',
            'footerText' => 'Authorized and Certified',
            'fontFamily' => 'sans-serif',
        ],
        'is_active' => false,
    ]);

    $data = $template->refresh()->template_data;

    expect($data['version'])->toBe(CertificateTemplateData::VERSION)
        ->and($data['design'])->toBe('classic')
        ->and($data['content']['certificateTitle'])->toBe('Certificate of Achievement')
        ->and($data['colorScheme']['primary'])->toBe('#1e40af');
});

it('blocks non-admins from the builder', function () {
    $student = User::factory()->create(['role' => 'student']);

    $this->actingAs($student)
        ->get(route('certificate.templates.index'))
        ->assertRedirect();
});
