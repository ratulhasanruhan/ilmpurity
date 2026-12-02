import { cn } from '@/lib/utils';
import { ChevronDown, Lock, Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { MediaPickerDialog } from '@/components/media-library/media-picker-dialog';
import { isInjectedField } from './data/categories';
import type { CategoryConfig } from './data/categories';
import type {
   CertificateData,
   FieldDef,
   TemplateId,
   TemplateLabels,
} from './types';

const FIELD_CLASSES =
   'w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none';

// ─── Field renderers ──────────────────────────────────────────────────────

interface FieldProps {
   def: FieldDef;
   value: string;
   onChange: (value: string) => void;
}

const FieldLabel = ({ def }: { def: FieldDef }) => (
   <label
      htmlFor={def.key}
      className="flex items-center gap-1 text-sm font-medium text-foreground"
   >
      {def.label}
      {!def.required && (
         <span className="text-xs font-normal text-muted-foreground">
            (optional)
         </span>
      )}
   </label>
);

const InputField = ({ def, value, onChange }: FieldProps) => (
   <div className="flex flex-col gap-1.5">
      <FieldLabel def={def} />
      <input
         id={def.key}
         type="text"
         value={value}
         onChange={(event) => onChange(event.target.value)}
         placeholder={def.placeholder}
         className={FIELD_CLASSES}
      />
   </div>
);

const TextareaField = ({ def, value, onChange }: FieldProps) => (
   <div className="flex flex-col gap-1.5">
      <FieldLabel def={def} />
      <textarea
         id={def.key}
         value={value}
         onChange={(event) => onChange(event.target.value)}
         placeholder={def.placeholder}
         rows={2}
         className={cn(FIELD_CLASSES, 'resize-none')}
      />
   </div>
);

/**
 * A field the LMS fills in per student. Shown read-only with its stand-in
 * value so the author can see the finished layout without being able to
 * hard-code a single student's details into the template.
 */
const InjectedField = ({ def, value }: { def: FieldDef; value: string }) => (
   <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
         {def.label}
         <Lock className="h-3 w-3" />
      </span>
      <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-muted px-3.5 py-2.5 text-sm text-muted-foreground">
         <span className="truncate italic">{value || def.placeholder}</span>
      </div>
      <p className="text-xs text-muted-foreground">
         Filled in automatically for each student.
      </p>
   </div>
);

interface LogoFieldProps {
   logoUrl: string;
   onUpload: (file: File, previewUrl: string) => void;
   onRemove: () => void;
}

const LogoField = ({ logoUrl, onUpload, onRemove }: LogoFieldProps) => {
   const fileInputRef = useRef<HTMLInputElement>(null);
   const [pickerOpen, setPickerOpen] = useState(false);

   const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];

      if (file) {
         onUpload(file, URL.createObjectURL(file));
      }

      event.target.value = '';
   };

   return (
      <div className="flex flex-col gap-1.5">
         <span className="flex items-center gap-1 text-sm font-medium text-foreground">
            Logo
            <span className="text-xs font-normal text-muted-foreground">
               (optional)
            </span>
         </span>

         {logoUrl ? (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-muted p-3">
               <img
                  src={logoUrl}
                  alt="Uploaded logo"
                  className="h-10 max-w-30 object-contain"
               />
               <button
                  type="button"
                  onClick={() => {
                     if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                     }
                     onRemove();
                  }}
                  className="ml-auto flex cursor-pointer items-center gap-1 text-xs text-muted-foreground transition hover:text-destructive"
               >
                  <X className="h-3.5 w-3.5" />
                  Remove
               </button>
            </div>
         ) : (
            <>
               <div className="flex flex-col gap-2">
                  <button
                     type="button"
                     onClick={() => fileInputRef.current?.click()}
                     className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted px-4 py-3 text-sm text-muted-foreground transition hover:border-primary hover:bg-accent hover:text-foreground"
                  >
                     <Upload className="h-4 w-4" />
                     Upload your logo (PNG, JPG, SVG)
                  </button>
                  <MediaPickerDialog
                     open={pickerOpen}
                     onOpenChange={setPickerOpen}
                     accept={['images']}
                     onSelect={(item) => {
                        // Pass null for file since it's a URL, and the URL for preview
                        onUpload(null as any, item.url);
                     }}
                  />
                  <button
                     type="button"
                     onClick={() => setPickerOpen(true)}
                     className="text-center text-xs font-medium text-primary hover:underline"
                  >
                     Or choose from Media Library
                  </button>
               </div>
            </>
         )}

         <input
            ref={fileInputRef}
            name="logo"
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            className="hidden"
            onChange={handleFile}
         />
         <p className="text-xs text-muted-foreground">
            Recommended: PNG or SVG, max 1MB.
         </p>
      </div>
   );
};

// ─── Signature label editor ───────────────────────────────────────────────

interface LabelRowProps {
   label: string;
   value: string;
   placeholder: string;
   onChange: (value: string) => void;
}

const LabelRow = ({ label, value, placeholder, onChange }: LabelRowProps) => (
   <div className="flex items-center gap-3">
      <span className="w-28 shrink-0 text-xs text-muted-foreground">
         {label}
      </span>
      <input
         type="text"
         value={value}
         placeholder={placeholder}
         onChange={(event) => onChange(event.target.value)}
         className="flex-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-foreground transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
      />
   </div>
);

// ─── Main field list ──────────────────────────────────────────────────────

interface CertificateFieldsProps {
   data: CertificateData;
   category: CategoryConfig;
   template: TemplateId;
   templateLabels: TemplateLabels;
   logoUrl: string;
   onLabelsChange: (labels: TemplateLabels) => void;
   onChange: (data: CertificateData) => void;
   onLogoChange: (file: File | null, previewUrl: string) => void;
}

/** The Academic design always renders a Dean's signature line */
const ACADEMIC_INSTRUCTOR_FIELD: FieldDef = {
   key: 'instructorName',
   label: "Dean's Name",
   placeholder: 'e.g. Dr. Jane Smith',
   type: 'input',
};

const CertificateFields = ({
   data,
   category,
   template,
   templateLabels,
   logoUrl,
   onLabelsChange,
   onChange,
   onLogoChange,
}: CertificateFieldsProps) => {
   const [labelsOpen, setLabelsOpen] = useState(false);

   const set = (key: keyof CertificateData) => (value: string) =>
      onChange({ ...data, [key]: value });

   const setLabel = (key: keyof TemplateLabels) => (value: string) =>
      onLabelsChange({ ...templateLabels, [key]: value });

   // The Academic template needs an instructor even when the chosen category
   // does not list one
   const categoryHasInstructor = category.fields.some(
      (field) => field.key === 'instructorName',
   );
   const fields =
      template === 'academic' && !categoryHasInstructor
         ? [...category.fields, ACADEMIC_INSTRUCTOR_FIELD]
         : category.fields;

   const fieldKeys = fields.map((field) => field.key);
   const hasOrg = fieldKeys.includes('organization');
   const hasInstructor = fieldKeys.includes('instructorName');
   const hasDate = fieldKeys.includes('date');

   return (
      <div className="flex flex-col gap-5">
         {fields.map((def) => {
            if (def.type === 'logo') {
               return (
                  <LogoField
                     key={def.key}
                     logoUrl={logoUrl}
                     onUpload={(file, previewUrl) =>
                        onLogoChange(file, previewUrl)
                     }
                     onRemove={() => onLogoChange(null, '')}
                  />
               );
            }

            const value = data[def.key] ?? '';

            if (isInjectedField(def.key)) {
               return <InjectedField key={def.key} def={def} value={value} />;
            }

            const Field = def.type === 'textarea' ? TextareaField : InputField;

            return (
               <Field
                  key={def.key}
                  def={def}
                  value={value}
                  onChange={set(def.key)}
               />
            );
         })}

         {/* Intro line — every design renders one, so it is offered outside the
             per-category field list */}
         <InputField
            def={{
               key: 'introText',
               label: 'Intro Line',
               placeholder: 'e.g. This certificate is presented to',
               type: 'input',
            }}
            value={data.introText}
            onChange={set('introText')}
         />

         {(hasOrg || hasInstructor || hasDate) && (
            <div className="rounded-xl border border-border bg-accent">
               <button
                  type="button"
                  onClick={() => setLabelsOpen((open) => !open)}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground"
               >
                  <span>Customize signature labels</span>
                  <ChevronDown
                     className={cn(
                        'h-4 w-4 text-muted-foreground transition-transform duration-200',
                        labelsOpen && 'rotate-180',
                     )}
                  />
               </button>

               {labelsOpen && (
                  <div className="flex flex-col gap-3 border-t border-border px-4 py-4">
                     <p className="text-xs text-muted-foreground">
                        Edit the labels shown under each footer section on the
                        certificate.
                     </p>
                     {hasOrg && (
                        <LabelRow
                           label="Organization"
                           value={templateLabels.organizationLabel}
                           placeholder="e.g. Issued by"
                           onChange={setLabel('organizationLabel')}
                        />
                     )}
                     {hasInstructor && (
                        <LabelRow
                           label="Instructor / Signer"
                           value={templateLabels.instructorLabel}
                           placeholder="e.g. Instructor"
                           onChange={setLabel('instructorLabel')}
                        />
                     )}
                     {hasDate && (
                        <LabelRow
                           label="Date"
                           value={templateLabels.dateLabel}
                           placeholder="e.g. Date Issued"
                           onChange={setLabel('dateLabel')}
                        />
                     )}
                  </div>
               )}
            </div>
         )}
      </div>
   );
};

export default CertificateFields;
