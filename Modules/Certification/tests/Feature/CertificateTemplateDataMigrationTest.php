<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Modules\Certification\Support\CertificateTemplateData;

uses(RefreshDatabase::class);

it('upgrades every stored v1 template_data blob to v2', function () {
    DB::table('certificate_templates')->insert([
        [
            'name' => 'Legacy Blue',
            'type' => 'course',
            'logo_path' => null,
            'template_data' => json_encode([
                'primaryColor' => '#1e40af',
                'secondaryColor' => '#475569',
                'backgroundColor' => '#eff6ff',
                'borderColor' => '#2563eb',
                'titleText' => 'Certificate of Achievement',
                'descriptionText' => 'This certificate is proudly presented to',
                'completionText' => 'for successfully completing the course',
                'footerText' => 'Authorized and Certified',
                'fontFamily' => 'sans-serif',
            ]),
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'name' => 'Already V2',
            'type' => 'exam',
            'logo_path' => null,
            'template_data' => json_encode(CertificateTemplateData::default('modern')),
            'is_active' => false,
            'created_at' => now(),
            'updated_at' => now(),
        ],
    ]);

    // RefreshDatabase already ran every migration once (including this one)
    // before the legacy row above was inserted, so re-running it through
    // artisan would be a no-op. Re-invoking the migration file directly
    // exercises the same `up()` logic against the freshly seeded rows.
    (require base_path('Modules/Certification/database/migrations/2026_09_06_101109_upgrade_certificate_template_data_to_v2.php'))->up();

    $rows = DB::table('certificate_templates')->orderBy('id')->get();

    $legacy = json_decode($rows[0]->template_data, true);
    expect($legacy['version'])->toBe(CertificateTemplateData::VERSION)
        ->and($legacy['design'])->toBe('classic')
        ->and($legacy['content']['certificateTitle'])->toBe('Certificate of Achievement');

    $alreadyV2 = json_decode($rows[1]->template_data, true);
    expect($alreadyV2['design'])->toBe('modern');
});
