/**
 * Certificate Template Types
 */

import type { CertificateTemplateData } from '../certificate-generator/types';
import type { MarksheetTemplateData } from '../marksheet-generator/types';

declare global {
   interface CertificateTemplate extends TableCommon {
      type: 'course' | 'exam';
      name: string;
      logo_path: string | null;
      /**
       * Always the v2 shape — `CertificateTemplate::templateData()` normalizes
       * legacy rows on read.
       */
      template_data: CertificateTemplateData;
      is_active: boolean;
   }

   interface MarksheetTemplate extends TableCommon {
      type: 'course' | 'exam';
      name: string;
      logo_path: string | null;
      /**
       * Always the v2 shape — `MarksheetTemplate::templateData()` normalizes
       * legacy rows on read.
       */
      template_data: MarksheetTemplateData;
      is_active: boolean;
   }

   interface CertificateBuilderPageProps {
      template?: CertificateTemplate;
   }

   interface MarksheetBuilderPageProps {
      template?: MarksheetTemplate;
   }

   interface StudentCertificateProps {
      courseId: number;
      certificateTemplate: CertificateTemplate;
      course?: {
         title: string;
      };
      student?: {
         name: string;
      };
      completionDate?: string;
   }

   interface StudentMarks {
      assignment: {
         total: number;
         obtained: number;
         percentage: number;
      };
      quiz: {
         total: number;
         obtained: number;
         percentage: number;
      };
      overall: {
         percentage: number;
         grade: string;
      };
   }
}
