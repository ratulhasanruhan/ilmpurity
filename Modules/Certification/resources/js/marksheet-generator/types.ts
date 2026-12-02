export type MarksheetDesignId = 'classic' | 'modern' | 'elegant' | 'academic';

export const MARKSHEET_DESIGN_IDS: MarksheetDesignId[] = [
   'classic',
   'academic',
   'elegant',
   'modern',
];

/**
 * A marksheet has no per-category field list like a certificate — every
 * design renders the same fixed set of sections (header, student info,
 * marks table, footer), so there is nothing here that plays the role
 * `CategoryConfig` plays for certificates.
 */
export interface MarksheetColorScheme {
   primary: string; // headings, table header text, accents
   secondary: string; // body text, labels
   accent: string; // table header tint, dividers, subtle fills
   background: string;
   borderColor: string;
   headerFont: string; // font-family for the header text / heading
   bodyFont: string; // font-family for labels, values, table and footer
   headerFontSize: number; // px — header text
   institutionFontSize: number; // px — institution name
   labelFontSize: number; // px — small field labels (Student Name, Course, ...)
   valueFontSize: number; // px — field values
   tableHeaderFontSize: number; // px — marks table column headers
   tableCellFontSize: number; // px — marks table rows
   footerFontSize: number; // px — footer line
}

/** The admin-authored half of the template — everything else is injected per student. */
export interface MarksheetContent {
   headerText: string;
   institutionName: string;
   footerText: string;
}

/**
 * Shape persisted in `marksheet_templates.template_data`.
 * Version 1 was a flat blob of colours and texts; `normalizeTemplateData()` on
 * the PHP side upgrades those rows to this shape on read.
 */
export interface MarksheetTemplateData {
   version: 2;
   design: MarksheetDesignId;
   colorScheme: MarksheetColorScheme;
   content: MarksheetContent;
}

export const TEMPLATE_DATA_VERSION = 2;

export interface RenderContext {
   isCapturing?: boolean;
}

/**
 * Everything a marksheet template needs to render, once the admin-authored
 * content has been merged with one student's data.
 *
 * `StudentMarks` is declared globally in `types/certification.d.ts`.
 */
export interface MarksheetData extends MarksheetContent {
   logoDataUrl: string;
   studentName: string;
   courseName: string;
   completionDate: string;
   studentMarks: StudentMarks;
}

export const DEFAULT_CONTENT: MarksheetContent = {
   headerText: 'Academic Marksheet',
   institutionName: 'Learning Management System',
   footerText: 'This is an official academic record',
};

export const SAMPLE_STUDENT_MARKS: StudentMarks = {
   assignment: { total: 50, obtained: 45, percentage: 90 },
   quiz: { total: 30, obtained: 26, percentage: 87 },
   overall: { percentage: 91, grade: 'A' },
};

/**
 * Stand-in values for the fields the LMS injects per student. Shown in the
 * builder preview and on the design thumbnails so the admin can see the
 * finished layout while authoring.
 */
export const SAMPLE_STUDENT_DATA = {
   studentName: 'John Doe',
   courseName: 'Sample Course Name',
   completionDate: 'January 1, 2025',
   studentMarks: SAMPLE_STUDENT_MARKS,
} as const;
