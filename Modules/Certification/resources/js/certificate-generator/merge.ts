import { getCategoryOrDefault } from './data/categories';
import {
   DEFAULT_CERTIFICATE,
   SAMPLE_STUDENT_DATA,
   TEMPLATE_DATA_VERSION,
} from './types';
import type {
   CertificateContent,
   CertificateData,
   CertificateTemplateData,
   CategoryId,
   TemplateId,
} from './types';
import { DEFAULT_COLOR_SCHEMES, DEFAULT_TEMPLATE_LABELS } from './utils';

/** Values the LMS injects when issuing a certificate to a student. */
export interface StudentCertificateData {
   studentName: string;
   courseName: string;
   completionDate: string;
   /** Overall grade, when the course/exam produced one */
   grade?: string;
   /** Same-origin Media Library URL for the template's logo */
   logoUrl?: string | null;
}

/** A blank v2 template, used when the admin creates a new certificate. */
export function defaultTemplateData(
   category: CategoryId = 'completion',
   design: TemplateId = 'classic',
): CertificateTemplateData {
   return {
      version: TEMPLATE_DATA_VERSION,
      category,
      design,
      colorScheme: { ...DEFAULT_COLOR_SCHEMES[design] },
      labels: { ...DEFAULT_TEMPLATE_LABELS[design] },
      content: {
         ...contentFrom(DEFAULT_CERTIFICATE),
         certificateTitle: getCategoryOrDefault(category).defaultTitle,
      },
   };
}

/** Strips the injected fields, leaving only what the admin authors. */
export function contentFrom(data: CertificateData): CertificateContent {
   const {
      recipientName: _recipientName,
      courseTitle: _courseTitle,
      date: _date,
      score: _score,
      logoDataUrl: _logoDataUrl,
      ...content
   } = data;

   return content;
}

/**
 * Rebuilds the full render payload from stored content plus a set of injected
 * values. Missing keys fall back to the blank defaults so a template saved
 * under an older category never renders `undefined`.
 */
export function certificateFrom(
   content: Partial<CertificateContent>,
   injected: Partial<CertificateData> = {},
): CertificateData {
   return { ...DEFAULT_CERTIFICATE, ...content, ...injected };
}

/**
 * Builder preview: real authored content, stand-in values for the fields the
 * LMS fills per student.
 */
export function certificateForPreview(
   content: Partial<CertificateContent>,
   logoUrl?: string | null,
): CertificateData {
   return certificateFrom(content, {
      ...SAMPLE_STUDENT_DATA,
      logoDataUrl: logoUrl ?? '',
   });
}

/**
 * Student view: real authored content merged with that student's data.
 *
 * `score` is only populated when the active category actually renders it —
 * otherwise a grade would leak into the certificate's extra-info line for
 * categories that never asked for one.
 */
export function certificateForStudent(
   templateData: CertificateTemplateData,
   student: StudentCertificateData,
): CertificateData {
   const category = getCategoryOrDefault(templateData.category);
   const rendersScore = category.fields.some((field) => field.key === 'score');

   return certificateFrom(templateData.content, {
      recipientName: student.studentName,
      courseTitle: student.courseName,
      date: student.completionDate,
      score: rendersScore ? (student.grade ?? '') : '',
      logoDataUrl: student.logoUrl ?? '',
   });
}
