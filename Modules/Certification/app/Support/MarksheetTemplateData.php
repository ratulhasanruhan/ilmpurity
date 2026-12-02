<?php

namespace Modules\Certification\Support;

/**
 * Normalizes and supplies defaults for `marksheet_templates.template_data`.
 *
 * Version 1 stored a flat blob of four colours plus three text strings, with a
 * single fixed layout. Version 2 stores the design and its full colour/
 * typography scheme separately from the admin-authored content, mirroring
 * `CertificateTemplateData` — the same shape, applied to a tabular document
 * instead of an ornate one.
 *
 * The TypeScript mirror of this shape lives in
 * `Modules/Certification/resources/js/marksheet-generator/types.ts`.
 */
final class MarksheetTemplateData
{
    public const VERSION = 2;

    public const DESIGNS = ['classic', 'academic', 'elegant', 'modern'];

    public const DEFAULT_DESIGN = 'classic';

    /**
     * Colour and typography defaults per design.
     *
     * Kept in sync with DEFAULT_COLOR_SCHEMES in the generator's `utils.ts`.
     *
     * @var array<string, array<string, string|int>>
     */
    private const COLOR_SCHEMES = [
        'classic' => [
            'primary' => '#1e40af',
            'secondary' => '#475569',
            'accent' => '#dbeafe',
            'background' => '#ffffff',
            'borderColor' => '#2563eb',
            'headerFont' => "'Lato', sans-serif",
            'bodyFont' => "'Lato', sans-serif",
            'headerFontSize' => 26,
            'institutionFontSize' => 15,
            'labelFontSize' => 12,
            'valueFontSize' => 17,
            'tableHeaderFontSize' => 14,
            'tableCellFontSize' => 14,
            'footerFontSize' => 12,
        ],
        'academic' => [
            'primary' => '#1a3a5c',
            'secondary' => '#334155',
            'accent' => '#e8edf1',
            'background' => '#f7f9fb',
            'borderColor' => '#1a3a5c',
            'headerFont' => "'Libre Baskerville', Georgia, serif",
            'bodyFont' => "'Lato', sans-serif",
            'headerFontSize' => 24,
            'institutionFontSize' => 15,
            'labelFontSize' => 11,
            'valueFontSize' => 16,
            'tableHeaderFontSize' => 13,
            'tableCellFontSize' => 14,
            'footerFontSize' => 11,
        ],
        'elegant' => [
            'primary' => '#6b21a8',
            'secondary' => '#3f2d4d',
            'accent' => '#f3e8ff',
            'background' => '#fdf9ff',
            'borderColor' => '#c026d3',
            'headerFont' => "'Cormorant Garamond', Georgia, serif",
            'bodyFont' => "'Cormorant Garamond', Georgia, serif",
            'headerFontSize' => 30,
            'institutionFontSize' => 16,
            'labelFontSize' => 12,
            'valueFontSize' => 18,
            'tableHeaderFontSize' => 14,
            'tableCellFontSize' => 15,
            'footerFontSize' => 13,
        ],
        'modern' => [
            'primary' => '#047857',
            'secondary' => '#1f2937',
            'accent' => '#d1fae5',
            'background' => '#f8fefb',
            'borderColor' => '#10b981',
            'headerFont' => "'Lato', sans-serif",
            'bodyFont' => "'Lato', sans-serif",
            'headerFontSize' => 26,
            'institutionFontSize' => 14,
            'labelFontSize' => 11,
            'valueFontSize' => 17,
            'tableHeaderFontSize' => 13,
            'tableCellFontSize' => 14,
            'footerFontSize' => 11,
        ],
    ];

    /**
     * Every admin-authored content key, with its blank/default value. The
     * injected fields (student name, course, date, marks, logo) are
     * deliberately absent — they are supplied per student at render time.
     *
     * @var array<string, string>
     */
    private const CONTENT_KEYS = [
        'headerText' => 'Academic Marksheet',
        'institutionName' => 'Learning Management System',
        'footerText' => 'This is an official academic record',
    ];

    /**
     * @return array<string, string|int>
     */
    public static function colorScheme(string $design): array
    {
        return self::COLOR_SCHEMES[$design] ?? self::COLOR_SCHEMES[self::DEFAULT_DESIGN];
    }

    /**
     * A blank, valid v2 payload — used when no active template exists.
     *
     * @return array{version: int, design: string, colorScheme: array<string, string|int>, content: array<string, string>}
     */
    public static function default(string $design = self::DEFAULT_DESIGN): array
    {
        return [
            'version' => self::VERSION,
            'design' => $design,
            'colorScheme' => self::colorScheme($design),
            'content' => self::CONTENT_KEYS,
        ];
    }

    /**
     * Coerces any stored payload — v1, v2, partial or empty — into a complete
     * v2 payload. Safe to call on every read.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public static function normalize(array $data): array
    {
        if (self::isLegacy($data)) {
            $data = self::fromLegacy($data);
        }

        $design = in_array($data['design'] ?? null, self::DESIGNS, true)
            ? $data['design']
            : self::DEFAULT_DESIGN;

        return [
            'version' => self::VERSION,
            'design' => $design,
            // Merging over the defaults means a scheme saved before a new
            // typography control existed still renders correctly.
            'colorScheme' => array_merge(
                self::colorScheme($design),
                array_intersect_key(
                    (array) ($data['colorScheme'] ?? []),
                    self::colorScheme($design)
                )
            ),
            'content' => array_merge(
                self::CONTENT_KEYS,
                array_intersect_key(
                    (array) ($data['content'] ?? []),
                    self::CONTENT_KEYS
                )
            ),
        ];
    }

    /**
     * Decides whether a payload needs the version 1 → 2 upgrade.
     *
     * The version number alone is not enough to go on: a validated request can
     * legitimately arrive without it, and mistaking a v2 payload for a legacy
     * one silently resets the chosen design. Any of the v2 structural keys is
     * treated as proof the payload is already v2.
     *
     * @param  array<string, mixed>  $data
     */
    private static function isLegacy(array $data): bool
    {
        if (($data['version'] ?? null) === self::VERSION) {
            return false;
        }

        foreach (['design', 'colorScheme', 'content'] as $key) {
            if (isset($data[$key])) {
                return false;
            }
        }

        return true;
    }

    /**
     * Maps a version 1 payload onto the v2 shape.
     *
     * The four flat colours become the Classic design's role colours;
     * `fontFamily` is superseded by the header/body font pickers and dropped.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private static function fromLegacy(array $data): array
    {
        $scheme = self::colorScheme(self::DEFAULT_DESIGN);

        foreach ([
            'primary' => 'primaryColor',
            'secondary' => 'secondaryColor',
            'background' => 'backgroundColor',
            'borderColor' => 'borderColor',
        ] as $target => $legacyKey) {
            if (! empty($data[$legacyKey]) && is_string($data[$legacyKey])) {
                $scheme[$target] = $data[$legacyKey];
            }
        }

        return [
            'version' => self::VERSION,
            'design' => self::DEFAULT_DESIGN,
            'colorScheme' => $scheme,
            'content' => [
                'headerText' => $data['headerText'] ?? self::CONTENT_KEYS['headerText'],
                'institutionName' => $data['institutionName'] ?? self::CONTENT_KEYS['institutionName'],
                'footerText' => $data['footerText'] ?? self::CONTENT_KEYS['footerText'],
            ],
        ];
    }
}
