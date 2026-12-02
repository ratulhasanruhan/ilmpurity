import { Lock, Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { MediaPickerDialog } from '@/components/media-library/media-picker-dialog';
import type { MarksheetContent } from './types';

const FIELD_CLASSES =
   'w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none';

interface FieldProps {
   id: string;
   label: string;
   value: string;
   placeholder: string;
   onChange: (value: string) => void;
}

const InputField = ({
   id,
   label,
   value,
   placeholder,
   onChange,
}: FieldProps) => (
   <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
         {label}
      </label>
      <input
         id={id}
         type="text"
         value={value}
         onChange={(event) => onChange(event.target.value)}
         placeholder={placeholder}
         className={FIELD_CLASSES}
      />
   </div>
);

const TextareaField = ({
   id,
   label,
   value,
   placeholder,
   onChange,
}: FieldProps) => (
   <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
         {label}
      </label>
      <textarea
         id={id}
         value={value}
         onChange={(event) => onChange(event.target.value)}
         placeholder={placeholder}
         rows={2}
         className={`${FIELD_CLASSES} resize-none`}
      />
   </div>
);

/**
 * A value the LMS fills in per student. Shown read-only with its stand-in
 * value so the author can see the finished layout without being able to
 * hard-code a single student's data into the template.
 */
const InjectedField = ({ label, value }: { label: string; value: string }) => (
   <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
         {label}
         <Lock className="h-3 w-3" />
      </span>
      <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-muted px-3.5 py-2.5 text-sm text-muted-foreground">
         <span className="truncate italic">{value}</span>
      </div>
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

interface MarksheetFieldsProps {
   content: MarksheetContent;
   logoUrl: string;
   onChange: (content: MarksheetContent) => void;
   onLogoChange: (file: File | null, previewUrl: string) => void;
}

const MarksheetFields = ({
   content,
   logoUrl,
   onChange,
   onLogoChange,
}: MarksheetFieldsProps) => {
   const set = (key: keyof MarksheetContent) => (value: string) =>
      onChange({ ...content, [key]: value });

   return (
      <div className="flex flex-col gap-5">
         <InputField
            id="headerText"
            label="Header Text"
            value={content.headerText}
            placeholder="e.g. Academic Marksheet"
            onChange={set('headerText')}
         />
         <InputField
            id="institutionName"
            label="Institution Name"
            value={content.institutionName}
            placeholder="e.g. Learning Management System"
            onChange={set('institutionName')}
         />
         <TextareaField
            id="footerText"
            label="Footer Text"
            value={content.footerText}
            placeholder="e.g. This is an official academic record"
            onChange={set('footerText')}
         />

         <LogoField
            logoUrl={logoUrl}
            onUpload={(file, previewUrl) => onLogoChange(file, previewUrl)}
            onRemove={() => onLogoChange(null, '')}
         />

         <div className="flex flex-col gap-3 rounded-xl border border-border bg-accent p-4">
            <p className="text-xs text-muted-foreground">
               These fields are filled in automatically for each student.
            </p>
            <InjectedField label="Student Name" value="John Doe" />
            <InjectedField label="Course" value="Sample Course Name" />
            <InjectedField label="Completion Date" value="January 1, 2025" />
            <InjectedField
               label="Marks & Grade"
               value="Assignment, Quiz, and overall grade"
            />
         </div>
      </div>
   );
};

export default MarksheetFields;
