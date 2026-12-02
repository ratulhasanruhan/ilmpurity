export type TemplateId = 'classic' | 'modern' | 'elegant' | 'academic';

export type CategoryId =
   | 'completion'
   | 'achievement'
   | 'excellence'
   | 'participation'
   | 'appreciation'
   | 'training'
   | 'membership'
   | 'recognition'
   | 'mentorship'
   | 'professional';

export const TEMPLATE_IDS: TemplateId[] = [
   'classic',
   'academic',
   'elegant',
   'modern',
];

/** All possible fields across every category */
export interface CertificateData {
   // Core — shown in all categories
   certificateTitle: string; // editable, pre-filled per category
   recipientName: string; // injected: the student's name
   courseTitle: string; // injected: the course / exam title
   subtitle: string;
   organization: string;
   date: string; // injected: the completion date
   logoDataUrl: string;
   /**
    * Overrides the template's built-in "presented to" line. Empty means the
    * template renders its own default phrasing.
    */
   introText: string;
   // Category-specific extras
   instructorName: string; // completion, training, mentorship
   score: string; // injected: achievement, excellence
   duration: string; // training
   certificationId: string; // professional
   validUntil: string; // professional
   focusArea: string; // excellence, mentorship
   menteeName: string; // mentorship
   recognitionText: string; // appreciation
}

/** Defines one field shown in the builder for a given category */
export interface FieldDef {
   key: keyof CertificateData;
   label: string;
   placeholder: string;
   required?: boolean;
   type: 'input' | 'textarea' | 'logo';
}

export interface ColorScheme {
   /** SVG border — main outer frame / dominant colour */
   borderColorPrimary: string;
   /** SVG border — secondary inner frame */
   borderColorSecondary: string;
   /** SVG border — ornament / accent details (stars, circle, ribbon, gradient stop) */
   borderColorAccent: string;
   /** Template's primary brand colour (headings, bars, ornament lines, etc.) */
   primary: string;
   accent: string;
   background: string;
   text: string;
   backgroundPattern: string; // "" | "pattern-1" | ...
   borderDecor: string; // "" | "border-decor-1" | ...
   scriptFont: string; // font-family for signature / handwriting areas
   nameFont: string; // font-family for the recipient name
   subtitleFont: string; // font-family for the subtitle / body phrase line
   bodyFont: string; // font-family for the "Awarded to / Presented to" intro line
   nameFontSize: number; // px — recipient name
   subtitleFontSize: number; // px — subtitle / phrase line
   scriptFontSize: number; // px — signature / footer names
   bodyFontSize: number; // px — "Awarded to / Presented to" intro line
   titleFontSize: number; // px — certificate title heading (uppercase label at top)
   courseFontSize: number; // px — course / degree name
   organizationFontSize: number; // px — organization name (prominent header in Academic; unused elsewhere)
   extraInfoFontSize: number; // px — score / grade / extra info meta line
   labelFontSize: number; // px — small footer labels (Issued by, Instructor, Date, etc.)
}

export interface ColorSchemeLabel {
   borderColorPrimary: string;
   borderColorSecondary: string;
   borderColorAccent: string;
   primary: string;
   accent: string;
   background: string;
   text: string;
}

/**
 * Passed to every template during PDF generation so styles can differ
 * between the live preview and the rasterised capture.
 * React re-renders with isCapturing=true before the capture runs,
 * then resets to false after capture completes.
 */
export interface RenderContext {
   isCapturing?: boolean;
}

/** Editable display labels for the signature / footer row of each template */
export interface TemplateLabels {
   organizationLabel: string; // label shown under the organization value
   instructorLabel: string; // label shown under the instructorName value
   dateLabel: string; // label shown under the date value
}

/**
 * The admin-authored half of `CertificateData` — everything the LMS does not
 * inject per student.
 *
 * @see ./data/categories.ts INJECTED_FIELDS
 */
export type CertificateContent = Omit<
   CertificateData,
   'recipientName' | 'courseTitle' | 'date' | 'score' | 'logoDataUrl'
>;

/**
 * Shape persisted in `certificate_templates.template_data`.
 * Version 1 was a flat blob of colours and texts; `normalizeTemplateData()` on
 * the PHP side upgrades those rows to this shape on read.
 */
export interface CertificateTemplateData {
   version: 2;
   category: CategoryId;
   design: TemplateId;
   colorScheme: ColorScheme;
   labels: TemplateLabels;
   content: CertificateContent;
}

export const TEMPLATE_DATA_VERSION = 2;

export const DEFAULT_CERTIFICATE: CertificateData = {
   certificateTitle: 'Certificate of Completion',
   recipientName: '',
   courseTitle: '',
   subtitle: '',
   organization: '',
   date: '',
   logoDataUrl: '',
   introText: '',
   instructorName: '',
   score: '',
   duration: '',
   certificationId: '',
   validUntil: '',
   focusArea: '',
   menteeName: '',
   recognitionText: '',
};

/**
 * Stand-in values for the fields the LMS injects per student. Shown in the
 * builder preview and on the template thumbnails so the admin can see the
 * finished layout while authoring.
 */
export const SAMPLE_STUDENT_DATA = {
   recipientName: 'John Doe',
   courseTitle: 'Sample Course Name',
   date: 'January 1, 2025',
   score: 'A+',
} as const;
