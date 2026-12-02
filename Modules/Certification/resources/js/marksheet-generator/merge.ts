import {
   DEFAULT_CONTENT,
   SAMPLE_STUDENT_DATA,
   TEMPLATE_DATA_VERSION,
} from './types';
import type {
   MarksheetContent,
   MarksheetData,
   MarksheetDesignId,
   MarksheetTemplateData,
} from './types';
import { DEFAULT_COLOR_SCHEMES } from './utils';

/** Values the LMS injects when issuing a marksheet to a student. */
export interface StudentMarksheetData {
   studentName: string;
   courseName: string;
   completionDate: string;
   studentMarks: StudentMarks;
   /** Same-origin Media Library URL for the template's logo */
   logoUrl?: string | null;
}

/** A blank v2 template, used when the admin creates a new marksheet. */
export function defaultTemplateData(
   design: MarksheetDesignId = 'classic',
): MarksheetTemplateData {
   return {
      version: TEMPLATE_DATA_VERSION,
      design,
      colorScheme: { ...DEFAULT_COLOR_SCHEMES[design] },
      content: { ...DEFAULT_CONTENT },
   };
}

/**
 * Rebuilds the full render payload from stored content plus a set of injected
 * values. Missing keys fall back to the blank defaults so a template never
 * renders `undefined`.
 */
export function marksheetFrom(
   content: Partial<MarksheetContent>,
   injected: Partial<MarksheetData> = {},
): MarksheetData {
   return {
      ...DEFAULT_CONTENT,
      logoDataUrl: '',
      ...SAMPLE_STUDENT_DATA,
      ...content,
      ...injected,
   };
}

/**
 * Builder preview: real authored content, stand-in values for the fields the
 * LMS fills per student.
 */
export function marksheetForPreview(
   content: Partial<MarksheetContent>,
   logoUrl?: string | null,
): MarksheetData {
   return marksheetFrom(content, {
      ...SAMPLE_STUDENT_DATA,
      logoDataUrl: logoUrl ?? '',
   });
}

/** Student view: real authored content merged with that student's marks. */
export function marksheetForStudent(
   templateData: MarksheetTemplateData,
   student: StudentMarksheetData,
): MarksheetData {
   return marksheetFrom(templateData.content, {
      studentName: student.studentName,
      courseName: student.courseName,
      completionDate: student.completionDate,
      studentMarks: student.studentMarks,
      logoDataUrl: student.logoUrl ?? '',
   });
}
