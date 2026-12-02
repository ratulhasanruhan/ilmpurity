<?php

use Modules\Certification\Support\CertificateTemplateData;

it('passes a complete version 2 payload through unchanged', function () {
    $payload = CertificateTemplateData::default('modern');
    $payload['category'] = 'training';
    $payload['content']['certificateTitle'] = 'Certificate of Training';

    $normalized = CertificateTemplateData::normalize($payload);

    expect($normalized)->toBe($payload);
});

it('falls back to defaults for an empty payload', function () {
    $normalized = CertificateTemplateData::normalize([]);

    expect($normalized['version'])->toBe(CertificateTemplateData::VERSION)
        ->and($normalized['design'])->toBe('classic')
        ->and($normalized['category'])->toBe('completion')
        ->and($normalized['colorScheme'])->toBe(CertificateTemplateData::colorScheme('classic'))
        ->and($normalized['labels'])->toBe(CertificateTemplateData::labels('classic'));
});

it('rejects an unknown design and category', function () {
    $normalized = CertificateTemplateData::normalize([
        'version' => 2,
        'design' => 'holographic',
        'category' => 'wedding',
        'colorScheme' => [],
        'labels' => [],
        'content' => [],
    ]);

    expect($normalized['design'])->toBe('classic')
        ->and($normalized['category'])->toBe('completion');
});

it('fills in typography keys missing from an older saved scheme', function () {
    $normalized = CertificateTemplateData::normalize([
        'version' => 2,
        'design' => 'elegant',
        'category' => 'completion',
        // A scheme saved before the font-size controls existed
        'colorScheme' => ['primary' => '#123456'],
        'labels' => [],
        'content' => [],
    ]);

    expect($normalized['colorScheme']['primary'])->toBe('#123456')
        ->and($normalized['colorScheme']['nameFontSize'])
        ->toBe(CertificateTemplateData::colorScheme('elegant')['nameFontSize']);
});

it('drops keys that are not part of the schema', function () {
    $normalized = CertificateTemplateData::normalize([
        'version' => 2,
        'design' => 'classic',
        'category' => 'completion',
        'colorScheme' => ['primary' => '#111111', 'bogusKey' => 'x'],
        'labels' => ['dateLabel' => 'Issued', 'bogusLabel' => 'x'],
        // recipientName is injected per student and must never be stored
        'content' => ['certificateTitle' => 'Title', 'recipientName' => 'Leaked'],
    ]);

    expect($normalized['colorScheme'])->not->toHaveKey('bogusKey')
        ->and($normalized['labels'])->not->toHaveKey('bogusLabel')
        ->and($normalized['content'])->not->toHaveKey('recipientName');
});

describe('version 1 upgrade', function () {
    $legacy = [
        'primaryColor' => '#1e40af',
        'secondaryColor' => '#475569',
        'backgroundColor' => '#eff6ff',
        'borderColor' => '#2563eb',
        'titleText' => 'Certificate of Achievement',
        'descriptionText' => 'This certificate is proudly presented to',
        'completionText' => 'for successfully completing the course',
        'footerText' => 'Authorized and Certified',
        'fontFamily' => 'sans-serif',
    ];

    it('maps the legacy colours onto the classic scheme', function () use ($legacy) {
        $normalized = CertificateTemplateData::normalize($legacy);

        expect($normalized['version'])->toBe(CertificateTemplateData::VERSION)
            ->and($normalized['design'])->toBe('classic')
            ->and($normalized['colorScheme']['primary'])->toBe('#1e40af')
            ->and($normalized['colorScheme']['text'])->toBe('#475569')
            ->and($normalized['colorScheme']['background'])->toBe('#eff6ff')
            ->and($normalized['colorScheme']['borderColorPrimary'])->toBe('#2563eb');
    });

    it('maps the legacy texts onto the content fields', function () use ($legacy) {
        $normalized = CertificateTemplateData::normalize($legacy);

        expect($normalized['content']['certificateTitle'])->toBe('Certificate of Achievement')
            ->and($normalized['content']['subtitle'])->toBe('for successfully completing the course')
            ->and($normalized['content']['introText'])->toBe('This certificate is proudly presented to');
    });

    it('produces a payload that survives a second pass unchanged', function () use ($legacy) {
        $once = CertificateTemplateData::normalize($legacy);

        expect(CertificateTemplateData::normalize($once))->toBe($once);
    });
});
