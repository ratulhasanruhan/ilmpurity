<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\Certification\Models\MarksheetTemplate;
use Modules\Certification\Support\MarksheetTemplateData;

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
function marksheetPayload(array $overrides = []): array
{
    $templateData = array_replace_recursive(
        MarksheetTemplateData::default('modern'),
        $overrides['template_data'] ?? []
    );

    return [
        'name' => $overrides['name'] ?? 'Modern Green Marksheet',
        'type' => $overrides['type'] ?? 'course',
        'template_data' => json_encode($templateData),
    ];
}

it('stores a template with a valid version 2 payload', function () {
    $this->actingAs($this->admin)
        ->post(route('marksheet.templates.store'), marksheetPayload([
            'template_data' => [
                'content' => ['headerText' => 'Course Marksheet'],
            ],
        ]))
        ->assertRedirect(route('marksheet.templates.index'));

    $template = MarksheetTemplate::firstWhere('name', 'Modern Green Marksheet');

    expect($template)->not->toBeNull()
        ->and($template->template_data['version'])->toBe(MarksheetTemplateData::VERSION)
        ->and($template->template_data['design'])->toBe('modern')
        ->and($template->template_data['content']['headerText'])->toBe('Course Marksheet');
});

it('keeps font sizes as integers through the round trip', function () {
    $this->actingAs($this->admin)
        ->post(route('marksheet.templates.store'), marksheetPayload([
            'template_data' => ['colorScheme' => ['headerFontSize' => 32]],
        ]));

    $scheme = MarksheetTemplate::firstWhere('name', 'Modern Green Marksheet')->template_data['colorScheme'];

    expect($scheme['headerFontSize'])->toBe(32)->toBeInt();
});

it('rejects a design that does not exist', function () {
    $this->actingAs($this->admin)
        ->post(route('marksheet.templates.store'), marksheetPayload([
            'template_data' => ['design' => 'holographic'],
        ]))
        ->assertSessionHasErrors('template_data.design');

    expect(MarksheetTemplate::count())->toBe(0);
});

it('requires header text', function () {
    $payload = MarksheetTemplateData::default();
    $payload['content']['headerText'] = '';

    $this->actingAs($this->admin)
        ->post(route('marksheet.templates.store'), [
            'name' => 'Untitled',
            'type' => 'course',
            'template_data' => json_encode($payload),
        ])
        ->assertSessionHasErrors('template_data.content.headerText');
});

it('updates an existing template', function () {
    $template = MarksheetTemplate::create([
        'name' => 'Classic Blue Marksheet',
        'type' => 'course',
        'template_data' => MarksheetTemplateData::default('classic'),
        'is_active' => true,
    ]);

    $this->actingAs($this->admin)
        ->from(route('marksheet.templates.index'))
        ->post(route('marksheet.templates.update', $template->id), marksheetPayload([
            'name' => 'Renamed',
            'template_data' => [
                'design' => 'elegant',
                'content' => ['institutionName' => 'Acme Academy'],
            ],
        ]));

    $template->refresh();

    expect($template->name)->toBe('Renamed')
        ->and($template->template_data['design'])->toBe('elegant')
        ->and($template->template_data['content']['institutionName'])->toBe('Acme Academy');
});

it('activating a template only deactivates others of the same type', function () {
    $activeCourse = MarksheetTemplate::create([
        'name' => 'Course A',
        'type' => 'course',
        'template_data' => MarksheetTemplateData::default(),
        'is_active' => true,
    ]);
    $otherCourse = MarksheetTemplate::create([
        'name' => 'Course B',
        'type' => 'course',
        'template_data' => MarksheetTemplateData::default(),
        'is_active' => false,
    ]);
    $activeExam = MarksheetTemplate::create([
        'name' => 'Exam A',
        'type' => 'exam',
        'template_data' => MarksheetTemplateData::default(),
        'is_active' => true,
    ]);

    $this->actingAs($this->admin)
        ->from(route('marksheet.templates.index'))
        ->post(route('marksheet.templates.activate', $otherCourse->id), ['type' => 'course']);

    expect($otherCourse->refresh()->is_active)->toBeTrue()
        ->and($activeCourse->refresh()->is_active)->toBeFalse()
        ->and($activeExam->refresh()->is_active)->toBeTrue();
});

it('normalizes a legacy row on read', function () {
    $template = MarksheetTemplate::create([
        'name' => 'Legacy',
        'type' => 'course',
        'template_data' => [
            'primaryColor' => '#1e40af',
            'secondaryColor' => '#64748b',
            'backgroundColor' => '#ffffff',
            'borderColor' => '#3b82f6',
            'headerText' => 'Academic Marksheet',
            'institutionName' => 'Learning Management System',
            'footerText' => 'This is an official academic record',
            'fontFamily' => 'sans-serif',
        ],
        'is_active' => false,
    ]);

    $data = $template->refresh()->template_data;

    expect($data['version'])->toBe(MarksheetTemplateData::VERSION)
        ->and($data['design'])->toBe('classic')
        ->and($data['content']['headerText'])->toBe('Academic Marksheet')
        ->and($data['colorScheme']['primary'])->toBe('#1e40af');
});

it('blocks non-admins from the builder', function () {
    $student = User::factory()->create(['role' => 'student']);

    $this->actingAs($student)
        ->get(route('marksheet.templates.index'))
        ->assertRedirect();
});
