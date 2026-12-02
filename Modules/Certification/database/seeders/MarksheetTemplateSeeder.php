<?php

namespace Modules\Certification\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Certification\Models\MarksheetTemplate;
use Modules\Certification\Support\MarksheetTemplateData;

class MarksheetTemplateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ($this->templates() as $template) {
            MarksheetTemplate::firstOrCreate(
                ['name' => $template['name']],
                [
                    'type' => $template['type'],
                    'logo_path' => null,
                    'template_data' => MarksheetTemplateData::normalize([
                        'version' => MarksheetTemplateData::VERSION,
                        'design' => $template['design'],
                        'content' => $template['content'],
                    ]),
                    'is_active' => $template['is_active'],
                ]
            );
        }
    }

    /**
     * One template per design for courses, plus an exam variant, so a fresh
     * install shows what each design looks like.
     *
     * @return array<int, array<string, mixed>>
     */
    private function templates(): array
    {
        return [
            [
                'name' => 'Classic Blue Marksheet',
                'type' => 'course',
                'design' => 'classic',
                'content' => [
                    'headerText' => 'Academic Marksheet',
                    'institutionName' => 'Learning Management System',
                    'footerText' => 'This is an official academic record',
                ],
                'is_active' => true,
            ],
            [
                'name' => 'Academic Navy Marksheet',
                'type' => 'course',
                'design' => 'academic',
                'content' => [
                    'headerText' => 'Official Transcript',
                    'institutionName' => 'Premier Learning Academy',
                    'footerText' => 'Excellence in Academic Performance',
                ],
                'is_active' => false,
            ],
            [
                'name' => 'Elegant Purple Marksheet',
                'type' => 'course',
                'design' => 'elegant',
                'content' => [
                    'headerText' => 'Course Performance Report',
                    'institutionName' => 'Excellence in Education',
                    'footerText' => 'Certified Academic Achievement Record',
                ],
                'is_active' => false,
            ],
            [
                'name' => 'Modern Green Marksheet',
                'type' => 'course',
                'design' => 'modern',
                'content' => [
                    'headerText' => 'Course Marksheet',
                    'institutionName' => 'Learning Management System',
                    'footerText' => 'This is an official academic record',
                ],
                'is_active' => false,
            ],
            [
                'name' => 'Exam Results Marksheet',
                'type' => 'exam',
                'design' => 'classic',
                'content' => [
                    'headerText' => 'Examination Results',
                    'institutionName' => 'Learning Management System',
                    'footerText' => 'Official Examination Record',
                ],
                'is_active' => true,
            ],
        ];
    }
}
