<?php

use Modules\Certification\Support\MarksheetTemplateData;

it('passes a complete version 2 payload through unchanged', function () {
    $payload = MarksheetTemplateData::default('modern');
    $payload['content']['headerText'] = 'Course Marksheet';

    $normalized = MarksheetTemplateData::normalize($payload);

    expect($normalized)->toBe($payload);
});

it('falls back to defaults for an empty payload', function () {
    $normalized = MarksheetTemplateData::normalize([]);

    expect($normalized['version'])->toBe(MarksheetTemplateData::VERSION)
        ->and($normalized['design'])->toBe('classic')
        ->and($normalized['colorScheme'])->toBe(MarksheetTemplateData::colorScheme('classic'))
        ->and($normalized['content']['headerText'])->toBe('Academic Marksheet');
});

it('rejects an unknown design', function () {
    $normalized = MarksheetTemplateData::normalize([
        'version' => 2,
        'design' => 'holographic',
        'colorScheme' => [],
        'content' => [],
    ]);

    expect($normalized['design'])->toBe('classic');
});

it('fills in typography keys missing from an older saved scheme', function () {
    $normalized = MarksheetTemplateData::normalize([
        'version' => 2,
        'design' => 'elegant',
        // A scheme saved before the font-size controls existed
        'colorScheme' => ['primary' => '#123456'],
        'content' => [],
    ]);

    expect($normalized['colorScheme']['primary'])->toBe('#123456')
        ->and($normalized['colorScheme']['headerFontSize'])
        ->toBe(MarksheetTemplateData::colorScheme('elegant')['headerFontSize']);
});

it('drops keys that are not part of the schema', function () {
    $normalized = MarksheetTemplateData::normalize([
        'version' => 2,
        'design' => 'classic',
        'colorScheme' => ['primary' => '#111111', 'bogusKey' => 'x'],
        // studentName is injected per student and must never be stored
        'content' => ['headerText' => 'Title', 'studentName' => 'Leaked'],
    ]);

    expect($normalized['colorScheme'])->not->toHaveKey('bogusKey')
        ->and($normalized['content'])->not->toHaveKey('studentName');
});

describe('version 1 upgrade', function () {
    $legacy = [
        'primaryColor' => '#1e40af',
        'secondaryColor' => '#64748b',
        'backgroundColor' => '#ffffff',
        'borderColor' => '#3b82f6',
        'headerText' => 'Course Performance Report',
        'institutionName' => 'Excellence in Education',
        'footerText' => 'Certified Academic Achievement Record',
        'fontFamily' => 'sans-serif',
    ];

    it('maps the legacy colours onto the classic scheme', function () use ($legacy) {
        $normalized = MarksheetTemplateData::normalize($legacy);

        expect($normalized['version'])->toBe(MarksheetTemplateData::VERSION)
            ->and($normalized['design'])->toBe('classic')
            ->and($normalized['colorScheme']['primary'])->toBe('#1e40af')
            ->and($normalized['colorScheme']['secondary'])->toBe('#64748b')
            ->and($normalized['colorScheme']['background'])->toBe('#ffffff')
            ->and($normalized['colorScheme']['borderColor'])->toBe('#3b82f6');
    });

    it('maps the legacy texts onto the content fields', function () use ($legacy) {
        $normalized = MarksheetTemplateData::normalize($legacy);

        expect($normalized['content']['headerText'])->toBe('Course Performance Report')
            ->and($normalized['content']['institutionName'])->toBe('Excellence in Education')
            ->and($normalized['content']['footerText'])->toBe('Certified Academic Achievement Record');
    });

    it('produces a payload that survives a second pass unchanged', function () use ($legacy) {
        $once = MarksheetTemplateData::normalize($legacy);

        expect(MarksheetTemplateData::normalize($once))->toBe($once);
    });
});
