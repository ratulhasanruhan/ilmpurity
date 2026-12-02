<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Modules\Certification\Support\MarksheetTemplateData;

uses(RefreshDatabase::class);

it('upgrades every stored v1 template_data blob to v2', function () {
    DB::table('marksheet_templates')->insert([
        [
            'name' => 'Legacy Green',
            'type' => 'course',
            'logo_path' => null,
            'template_data' => json_encode([
                'primaryColor' => '#047857',
                'secondaryColor' => '#1f2937',
                'backgroundColor' => '#f0fdf4',
                'borderColor' => '#10b981',
                'headerText' => 'Course Performance Report',
                'institutionName' => 'Excellence in Education',
                'footerText' => 'Certified Academic Achievement Record',
                'fontFamily' => 'serif',
            ]),
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'name' => 'Already V2',
            'type' => 'exam',
            'logo_path' => null,
            'template_data' => json_encode(MarksheetTemplateData::default('academic')),
            'is_active' => false,
            'created_at' => now(),
            'updated_at' => now(),
        ],
    ]);

    // RefreshDatabase already ran every migration once (including this one)
    // before the legacy row above was inserted, so re-running it through
    // artisan would be a no-op. Re-invoking the migration file directly
    // exercises the same `up()` logic against the freshly seeded rows.
    (require base_path('Modules/Certification/database/migrations/2026_09_07_101922_upgrade_marksheet_template_data_to_v2.php'))->up();

    $rows = DB::table('marksheet_templates')->orderBy('id')->get();

    $legacy = json_decode($rows[0]->template_data, true);
    expect($legacy['version'])->toBe(MarksheetTemplateData::VERSION)
        ->and($legacy['design'])->toBe('classic')
        ->and($legacy['content']['headerText'])->toBe('Course Performance Report');

    $alreadyV2 = json_decode($rows[1]->template_data, true);
    expect($alreadyV2['design'])->toBe('academic');
});
