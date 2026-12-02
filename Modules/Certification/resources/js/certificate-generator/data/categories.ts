import type { CategoryId, CertificateData, FieldDef } from '../types';

export interface CategoryConfig {
   id: CategoryId;
   /** Pre-fills the editable certificate title field */
   defaultTitle: string;
   /** Emoji shown on the selector card */
   icon: string;
   /** Short name for the selector card */
   name: string;
   /** One-liner shown as the selector card's tooltip */
   tagline: string;
   /** Ordered list of fields shown in the builder for this category */
   fields: FieldDef[];
}

/**
 * Fields the LMS fills in automatically when a certificate is issued to a
 * student. The admin cannot type these — the builder renders them as locked
 * rows showing sample values, and `mergeStudentData()` substitutes the real
 * values at render time.
 *
 * @see ../merge.ts
 */
export const INJECTED_FIELDS: ReadonlySet<keyof CertificateData> = new Set([
   'recipientName',
   'courseTitle',
   'date',
   'score',
]);

export function isInjectedField(key: keyof CertificateData): boolean {
   return INJECTED_FIELDS.has(key);
}

// ─── Shared base fields ────────────────────────────────────────────────────

const titleField = (defaultTitle: string): FieldDef => ({
   key: 'certificateTitle',
   label: 'Certificate Title',
   placeholder: defaultTitle,
   required: true,
   type: 'input',
});

const recipientField: FieldDef = {
   key: 'recipientName',
   label: 'Recipient Name',
   placeholder: "The student's name",
   required: true,
   type: 'input',
};

const orgField: FieldDef = {
   key: 'organization',
   label: 'Organization / Issued by',
   placeholder: 'e.g. Acme Academy',
   type: 'input',
};

const dateField: FieldDef = {
   key: 'date',
   label: 'Date',
   placeholder: 'The completion date',
   type: 'input',
};

const logoField: FieldDef = {
   key: 'logoDataUrl',
   label: 'Logo',
   placeholder: '',
   type: 'logo',
};

// ─── Category definitions ──────────────────────────────────────────────────

export const CERTIFICATE_CATEGORIES: CategoryConfig[] = [
   {
      id: 'completion',
      defaultTitle: 'Certificate of Completion',
      icon: '🎓',
      name: 'Completion',
      tagline: 'For finishing a course',
      fields: [
         titleField('Certificate of Completion'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Course Name',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'has successfully completed',
            type: 'textarea',
         },
         {
            key: 'instructorName',
            label: 'Instructor Name',
            placeholder: 'e.g. Dr. Alex Johnson',
            type: 'input',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'achievement',
      defaultTitle: 'Certificate of Achievement',
      icon: '🏆',
      name: 'Achievement',
      tagline: 'For high performance',
      fields: [
         titleField('Certificate of Achievement'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Achievement Title',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'score',
            label: 'Score / Grade',
            placeholder: "The student's overall grade",
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'has achieved excellence in',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'excellence',
      defaultTitle: 'Certificate of Excellence',
      icon: '⭐',
      name: 'Excellence',
      tagline: 'For top performers',
      fields: [
         titleField('Certificate of Excellence'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Area of Excellence',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'focusArea',
            label: 'For outstanding performance in',
            placeholder: 'e.g. Machine Learning Fundamentals Cohort 2026',
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'is recognized for outstanding excellence in',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'participation',
      defaultTitle: 'Certificate of Participation',
      icon: '🤝',
      name: 'Participation',
      tagline: 'For events & workshops',
      fields: [
         titleField('Certificate of Participation'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Event / Workshop Name',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'has participated in',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'appreciation',
      defaultTitle: 'Certificate of Appreciation',
      icon: '💛',
      name: 'Appreciation',
      tagline: 'For thanking contributors',
      fields: [
         titleField('Certificate of Appreciation'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Role / Contribution',
            placeholder: 'The course or exam title',
            type: 'input',
         },
         {
            key: 'recognitionText',
            label: 'In recognition of',
            placeholder:
               'e.g. outstanding dedication and contribution to our learners',
            type: 'textarea',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'is sincerely appreciated for',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'training',
      defaultTitle: 'Certificate of Training',
      icon: '📋',
      name: 'Training',
      tagline: 'For training programs',
      fields: [
         titleField('Certificate of Training'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Training Program',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'duration',
            label: 'Duration / Hours',
            placeholder: 'e.g. 40 hours',
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'has successfully completed the training program',
            type: 'textarea',
         },
         {
            key: 'instructorName',
            label: 'Trainer / Instructor',
            placeholder: 'e.g. Sarah Williams',
            type: 'input',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'membership',
      defaultTitle: 'Certificate of Membership',
      icon: '🎖️',
      name: 'Membership',
      tagline: 'For cohorts & communities',
      fields: [
         titleField('Certificate of Membership'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Program / Community Name',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'is a proud member of',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'recognition',
      defaultTitle: 'Certificate of Recognition',
      icon: '🏅',
      name: 'Recognition',
      tagline: 'For special recognition',
      fields: [
         titleField('Certificate of Recognition'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Recognition For',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'is recognized for',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'mentorship',
      defaultTitle: 'Certificate of Mentorship',
      icon: '🌱',
      name: 'Mentorship',
      tagline: 'For mentors & coaches',
      fields: [
         titleField('Certificate of Mentorship'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Mentorship Area / Focus',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'menteeName',
            label: 'Mentee Name',
            placeholder: 'e.g. John Doe',
            type: 'input',
         },
         {
            key: 'focusArea',
            label: 'Program',
            placeholder: 'e.g. 6-Month Tech Mentorship Program',
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'has provided exemplary mentorship in',
            type: 'textarea',
         },
         orgField,
         dateField,
         logoField,
      ],
   },

   {
      id: 'professional',
      defaultTitle: 'Professional Certification',
      icon: '📜',
      name: 'Professional',
      tagline: 'For formal certifications',
      fields: [
         titleField('Professional Certification'),
         recipientField,
         {
            key: 'courseTitle',
            label: 'Certification Name',
            placeholder: 'The course or exam title',
            required: true,
            type: 'input',
         },
         {
            key: 'certificationId',
            label: 'Certification ID',
            placeholder: 'e.g. CWD-2026-001234',
            type: 'input',
         },
         {
            key: 'subtitle',
            label: 'Subtitle',
            placeholder: 'has successfully achieved the certification of',
            type: 'textarea',
         },
         {
            key: 'validUntil',
            label: 'Valid Until',
            placeholder: 'e.g. March 2028',
            type: 'input',
         },
         orgField,
         dateField,
         logoField,
      ],
   },
];

export const DEFAULT_CATEGORY: CategoryId = 'completion';

export function getCategoryById(id: string): CategoryConfig | undefined {
   return CERTIFICATE_CATEGORIES.find((category) => category.id === id);
}

export function getCategoryOrDefault(id: string | undefined): CategoryConfig {
   return (
      (id ? getCategoryById(id) : undefined) ??
      getCategoryById(DEFAULT_CATEGORY)!
   );
}
