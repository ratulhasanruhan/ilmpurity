<?php

namespace Modules\Certification\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Certification\Models\CertificateTemplate;
use Modules\Certification\Support\CertificateTemplateData;

class CertificateTemplateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ($this->templates() as $template) {
            CertificateTemplate::firstOrCreate(
                ['name' => $template['name']],
                [
                    'type' => $template['type'],
                    'logo_path' => null,
                    'template_data' => CertificateTemplateData::normalize([
                        'version' => CertificateTemplateData::VERSION,
                        'category' => $template['category'],
                        'design' => $template['design'],
                        'colorScheme' => $template['colorScheme'] ?? [],
                        'content' => $template['content'],
                    ]),
                    'is_active' => $template['is_active'],
                ]
            );
        }
    }

    /**
     * One template per design for courses, plus three exam variants, so a
     * fresh install shows what each design looks like.
     *
     * @return array<int, array<string, mixed>>
     */
    private function templates(): array
    {
        return [
            [
                'name' => 'Classic Gold',
                'type' => 'course',
                'category' => 'completion',
                'design' => 'classic',
                'content' => [
                    'certificateTitle' => 'Certificate of Completion',
                    'subtitle' => 'has successfully completed',
                    'organization' => 'Mentor LMS',
                    'instructorName' => '',
                ],
                'is_active' => true,
            ],
            [
                'name' => 'Academic Navy',
                'type' => 'course',
                'category' => 'completion',
                'design' => 'academic',
                'content' => [
                    'certificateTitle' => 'Certificate of Completion',
                    'subtitle' => 'has successfully completed',
                    'organization' => 'Mentor LMS',
                ],
                'is_active' => false,
            ],
            [
                'name' => 'Elegant Ivory',
                'type' => 'course',
                'category' => 'training',
                'design' => 'elegant',
                'content' => [
                    'certificateTitle' => 'Certificate of Training',
                    'subtitle' => 'has successfully completed the training program',
                    'organization' => 'Mentor LMS',
                ],
                'is_active' => false,
            ],
            [
                'name' => 'Modern Emerald',
                'type' => 'course',
                'category' => 'participation',
                'design' => 'modern',
                'content' => [
                    'certificateTitle' => 'Certificate of Participation',
                    'subtitle' => 'has participated in',
                    'organization' => 'Mentor LMS',
                ],
                'is_active' => false,
            ],
            [
                'name' => 'Exam Achievement',
                'type' => 'exam',
                'category' => 'achievement',
                'design' => 'classic',
                'content' => [
                    'certificateTitle' => 'Certificate of Achievement',
                    'subtitle' => 'has achieved excellence in',
                    'organization' => 'Mentor LMS',
                ],
                'is_active' => true,
            ],
            [
                'name' => 'Exam Excellence',
                'type' => 'exam',
                'category' => 'excellence',
                'design' => 'modern',
                'colorScheme' => [
                    'borderColorPrimary' => '#1e40af',
                    'borderColorSecondary' => '#dbeafe',
                    'borderColorAccent' => '#dbeafe',
                    'primary' => '#1e40af',
                    'accent' => '#dbeafe',
                ],
                'content' => [
                    'certificateTitle' => 'Certificate of Excellence',
                    'subtitle' => 'is recognized for outstanding excellence in',
                    'organization' => 'Mentor LMS',
                ],
                'is_active' => false,
            ],
        ];
    }
}
