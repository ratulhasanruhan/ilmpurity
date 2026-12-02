<?php

namespace Modules\Certification\Support;

/**
 * Normalizes and supplies defaults for `certificate_templates.template_data`.
 *
 * Version 1 stored a flat blob of four colours plus four text strings. Version 2
 * stores the design, its full colour/typography scheme, the signature labels,
 * and the admin-authored content separately, so the same payload drives the
 * builder, the admin previews, and the student's certificate.
 *
 * The TypeScript mirror of this shape lives in
 * `Modules/Certification/resources/js/certificate-generator/types.ts`.
 */
final class CertificateTemplateData
{
    public const VERSION = 2;

    public const DESIGNS = ['classic', 'academic', 'elegant', 'modern'];

    public const CATEGORIES = [
        'completion',
        'achievement',
        'excellence',
        'participation',
        'appreciation',
        'training',
        'membership',
        'recognition',
        'mentorship',
        'professional',
    ];

    public const DEFAULT_DESIGN = 'classic';

    public const DEFAULT_CATEGORY = 'completion';

    /**
     * Colour, decoration and typography defaults per design.
     *
     * Kept in sync with DEFAULT_COLOR_SCHEMES in the generator's `utils.ts`.
     *
     * @var array<string, array<string, string|int>>
     */
    private const COLOR_SCHEMES = [
        'classic' => [
            'borderColorPrimary' => '#c9952a',
            'borderColorSecondary' => '#e1c58a',
            'borderColorAccent' => '#d8b366',
            'primary' => '#b28815',
            'accent' => '#c9a64e',
            'background' => '#fdfaf3',
            'text' => '#5a4a2f',
            'backgroundPattern' => '',
            'borderDecor' => 'border-decor-1',
            'scriptFont' => "'Dancing Script', cursive",
            'nameFont' => "'Great Vibes', cursive",
            'subtitleFont' => "'Great Vibes', cursive",
            'bodyFont' => "'Libre Baskerville', Georgia, serif",
            'nameFontSize' => 44,
            'subtitleFontSize' => 24,
            'scriptFontSize' => 18,
            'bodyFontSize' => 12,
            'titleFontSize' => 14,
            'courseFontSize' => 20,
            'organizationFontSize' => 20,
            'extraInfoFontSize' => 20,
            'labelFontSize' => 10,
        ],
        'academic' => [
            'borderColorPrimary' => '#1a3a5c',
            'borderColorSecondary' => '#8ba8c0',
            'borderColorAccent' => '#8ba8c0',
            'primary' => '#1a3a5c',
            'accent' => '#8ba8c0',
            'background' => '#e8edf1',
            'text' => '#1c2d3e',
            'backgroundPattern' => '',
            'borderDecor' => 'border-minimal-1',
            'scriptFont' => "'Dancing Script', cursive",
            'nameFont' => "'Dancing Script', cursive",
            'subtitleFont' => "'Dancing Script', cursive",
            'bodyFont' => "'Dancing Script', cursive",
            'nameFontSize' => 58,
            'subtitleFontSize' => 24,
            'scriptFontSize' => 20,
            'bodyFontSize' => 13,
            'titleFontSize' => 14,
            'courseFontSize' => 24,
            'organizationFontSize' => 24,
            'extraInfoFontSize' => 20,
            'labelFontSize' => 14,
        ],
        'elegant' => [
            'borderColorPrimary' => '#c9952a',
            'borderColorSecondary' => '#e8c87a',
            'borderColorAccent' => '#c9952a',
            'primary' => '#c9952a',
            'accent' => '#e8c87a',
            'background' => '#fdf8ef',
            'text' => '#3d2700',
            'backgroundPattern' => '',
            'borderDecor' => 'border-elegant',
            'scriptFont' => "'Dancing Script', cursive",
            'nameFont' => "'Dancing Script', cursive",
            'subtitleFont' => "'Cormorant Garamond', Georgia, serif",
            'bodyFont' => "'Cormorant Garamond', Georgia, serif",
            'nameFontSize' => 60,
            'subtitleFontSize' => 18,
            'scriptFontSize' => 20,
            'bodyFontSize' => 14,
            'titleFontSize' => 13,
            'courseFontSize' => 20,
            'organizationFontSize' => 20,
            'extraInfoFontSize' => 20,
            'labelFontSize' => 9,
        ],
        'modern' => [
            'borderColorPrimary' => '#059669',
            'borderColorSecondary' => '#d1fae5',
            'borderColorAccent' => '#d1fae5',
            'primary' => '#059669',
            'accent' => '#d1fae5',
            'background' => '#ffffff',
            'text' => '#111827',
            'backgroundPattern' => '',
            'borderDecor' => 'border-modern',
            'scriptFont' => "'Dancing Script', cursive",
            'nameFont' => "'Lato', sans-serif",
            'subtitleFont' => "'Lato', sans-serif",
            'bodyFont' => "'Lato', sans-serif",
            'nameFontSize' => 52,
            'subtitleFontSize' => 18,
            'scriptFontSize' => 20,
            'bodyFontSize' => 13,
            'titleFontSize' => 16,
            'courseFontSize' => 24,
            'organizationFontSize' => 24,
            'extraInfoFontSize' => 20,
            'labelFontSize' => 10,
        ],
    ];

    /**
     * Signature-row labels per design.
     *
     * @var array<string, array{organizationLabel: string, instructorLabel: string, dateLabel: string}>
     */
    private const LABELS = [
        'classic' => [
            'organizationLabel' => 'Organization',
            'instructorLabel' => 'Instructor',
            'dateLabel' => 'Date Issued',
        ],
        'academic' => [
            'organizationLabel' => "Dean's Signature",
            'instructorLabel' => 'Chairman',
            'dateLabel' => 'Date Issued',
        ],
        'elegant' => [
            'organizationLabel' => 'Issued by',
            'instructorLabel' => 'Instructor',
            'dateLabel' => 'Date',
        ],
        'modern' => [
            'organizationLabel' => 'Issued by',
            'instructorLabel' => 'Instructor',
            'dateLabel' => 'Date',
        ],
    ];

    /**
     * Every admin-authored content key, with its blank value. The injected
     * fields (recipient, course, date, score, logo) are deliberately absent —
     * they are supplied per student at render time.
     *
     * @var array<string, string>
     */
    private const CONTENT_KEYS = [
        'certificateTitle' => 'Certificate of Completion',
        'subtitle' => '',
        'organization' => '',
        'introText' => '',
        'instructorName' => '',
        'duration' => '',
        'certificationId' => '',
        'validUntil' => '',
        'focusArea' => '',
        'menteeName' => '',
        'recognitionText' => '',
    ];

    /**
     * @return array<string, string|int>
     */
    public static function colorScheme(string $design): array
    {
        return self::COLOR_SCHEMES[$design] ?? self::COLOR_SCHEMES[self::DEFAULT_DESIGN];
    }

    /**
     * @return array{organizationLabel: string, instructorLabel: string, dateLabel: string}
     */
    public static function labels(string $design): array
    {
        return self::LABELS[$design] ?? self::LABELS[self::DEFAULT_DESIGN];
    }

    /**
     * A blank, valid v2 payload — used when no active template exists.
     *
     * @return array{version: int, category: string, design: string, colorScheme: array<string, string|int>, labels: array<string, string>, content: array<string, string>}
     */
    public static function default(string $design = self::DEFAULT_DESIGN): array
    {
        return [
            'version' => self::VERSION,
            'category' => self::DEFAULT_CATEGORY,
            'design' => $design,
            'colorScheme' => self::colorScheme($design),
            'labels' => self::labels($design),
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

        $category = in_array($data['category'] ?? null, self::CATEGORIES, true)
            ? $data['category']
            : self::DEFAULT_CATEGORY;

        return [
            'version' => self::VERSION,
            'category' => $category,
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
            'labels' => array_merge(
                self::labels($design),
                array_intersect_key(
                    (array) ($data['labels'] ?? []),
                    self::labels($design)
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

        foreach (['design', 'colorScheme', 'labels', 'content'] as $key) {
            if (isset($data[$key])) {
                return false;
            }
        }

        return true;
    }

    /**
     * Maps a version 1 payload onto the v2 shape.
     *
     * The four flat colours become the Classic design's border, heading and
     * body roles. `footerText` has no equivalent — the v2 designs end in a
     * signature row rather than a centred footer line — so it is dropped.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private static function fromLegacy(array $data): array
    {
        $scheme = self::colorScheme(self::DEFAULT_DESIGN);

        foreach ([
            'primary' => 'primaryColor',
            'text' => 'secondaryColor',
            'background' => 'backgroundColor',
            'borderColorPrimary' => 'borderColor',
            'borderColorAccent' => 'borderColor',
            'accent' => 'borderColor',
        ] as $target => $legacyKey) {
            if (! empty($data[$legacyKey]) && is_string($data[$legacyKey])) {
                $scheme[$target] = $data[$legacyKey];
            }
        }

        return [
            'version' => self::VERSION,
            'category' => self::DEFAULT_CATEGORY,
            'design' => self::DEFAULT_DESIGN,
            'colorScheme' => $scheme,
            'labels' => self::labels(self::DEFAULT_DESIGN),
            'content' => [
                'certificateTitle' => $data['titleText'] ?? self::CONTENT_KEYS['certificateTitle'],
                'subtitle' => $data['completionText'] ?? '',
                'introText' => $data['descriptionText'] ?? '',
            ],
        ];
    }
}
