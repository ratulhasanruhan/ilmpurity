import {
   FileArchive,
   FileText,
   Film,
   ImageIcon,
   Library,
   X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import InputError from '@/components/input-error';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
   MediaPickerDialog,
   type MediaGroupValue,
   type MediaPickerDialogProps,
} from './media-picker-dialog';
import { Input } from '../ui/input';

export type { MediaGroupValue };

export interface MediaPickerFieldProps {
   /** Label text for the field. */
   label: React.ReactNode;
   /** The `name` attribute for the native file input (existing upload path — unchanged). */
   name: string;
   /**
    * The `name` attribute for the hidden URL input.
    * When the user picks from the library this gets submitted instead of a file.
    * Convention: `{name}_media_url`, e.g. `thumbnail_media_url`.
    */
   mediaUrlName: string;
   /** Restrict which media groups are selectable in the picker. Omit for all. */
   accept?: MediaGroupValue[];
   /** Current value — shown as preview on an edit form. */
   defaultUrl?: string | null;
   /** Validation error message. */
   error?: string;
   className?: string;
}

const groupIcons: Record<MediaGroupValue, typeof Film> = {
   videos: Film,
   images: ImageIcon as unknown as typeof Film,
   documents: FileText,
   compressed: FileArchive,
};

/** Returns a readable MIME-type/group from an accepted array for the `accept` attribute on <input>. */
function buildAcceptAttr(accept?: MediaGroupValue[]): string | undefined {
   if (!accept || accept.length === 0) {
      return undefined;
   }

   const map: Record<MediaGroupValue, string> = {
      images: 'image/*',
      videos: 'video/*',
      documents: '.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.ppt,.pptx',
      compressed: '.zip,.rar,.7z,.tar,.gz',
   };

   return accept.map((g) => map[g]).join(',');
}

/**
 * A drop-in replacement for a bare `<Input type="file" name="..." />`.
 *
 * Renders:
 * - A label with a "Use From Media Library" button.
 * - A live preview (thumbnail or filename chip).
 * - The native file input (unchanged upload path).
 * - A hidden input carrying the picked Media Library URL.
 *
 * Mutual exclusion: choosing a local file clears any picked URL, and vice versa.
 */
export function MediaPickerField({
   label,
   name,
   mediaUrlName,
   accept,
   defaultUrl,
   error,
   className,
}: MediaPickerFieldProps) {
   const [pickerOpen, setPickerOpen] = useState(false);
   const [pickedUrl, setPickedUrl] = useState<string | null>(
      defaultUrl ?? null,
   );
   const [pickedName, setPickedName] = useState<string | null>(null);
   const [pickedGroup, setPickedGroup] = useState<MediaGroupValue | null>(null);
   const [localFile, setLocalFile] = useState<File | null>(null);
   const [localPreview, setLocalPreview] = useState<string | null>(null);
   const fileInputRef = useRef<HTMLInputElement>(null);

   // Determine what is currently selected
   const hasLocalFile = !!localFile;
   const hasPickedUrl = !!pickedUrl && !hasLocalFile;
   const hasSelection = hasLocalFile || hasPickedUrl;

   // ── Handlers ────────────────────────────────────────────────────────────

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0] ?? null;

      if (!file) {
         clearAll();
         return;
      }

      // Clear picked URL — file wins
      setPickedUrl(null);
      setPickedName(null);
      setPickedGroup(null);
      setLocalFile(file);

      // Generate preview for images
      if (file.type.startsWith('image/')) {
         const reader = new FileReader();
         reader.onload = (ev) => setLocalPreview(ev.target?.result as string);
         reader.readAsDataURL(file);
      } else {
         setLocalPreview(null);
      }
   };

   const handlePickerSelect: MediaPickerDialogProps['onSelect'] = ({
      url,
      name: n,
      group,
   }) => {
      // Clear local file — picked URL wins
      setLocalFile(null);
      setLocalPreview(null);
      if (fileInputRef.current) {
         fileInputRef.current.value = '';
      }

      setPickedUrl(url);
      setPickedName(n);
      setPickedGroup(group);
   };

   const clearAll = () => {
      setLocalFile(null);
      setLocalPreview(null);
      setPickedUrl(defaultUrl ?? null); // reset to original default, not fully null
      setPickedName(null);
      setPickedGroup(null);
      if (fileInputRef.current) {
         fileInputRef.current.value = '';
      }
   };

   const clearSelection = () => {
      setLocalFile(null);
      setLocalPreview(null);
      setPickedUrl(null);
      setPickedName(null);
      setPickedGroup(null);
      if (fileInputRef.current) {
         fileInputRef.current.value = '';
      }
   };

   // ── Preview rendering ────────────────────────────────────────────────────

   const renderPreview = () => {
      // // Local image preview
      // if (hasLocalFile && localPreview) {
      //    return (
      //       <div className="relative inline-flex w-full items-center justify-between gap-2 rounded-md border bg-muted px-2 py-1">
      //          <div className="flex items-center gap-2 overflow-hidden">
      //             <img
      //                src={localPreview}
      //                alt="preview"
      //                className="h-8 w-8 rounded object-cover"
      //             />
      //             <span className="max-w-[180px] truncate text-xs font-medium">
      //                {localFile!.name}
      //             </span>
      //          </div>

      //          <button
      //             type="button"
      //             onClick={clearSelection}
      //             className="cursor-pointer text-muted-foreground hover:text-destructive"
      //          >
      //             <X className="size-3.5" />
      //          </button>
      //       </div>
      //    );
      // }

      // // Local non-image file
      // if (hasLocalFile) {
      //    return (
      //       <div className="relative inline-flex w-full items-center justify-between gap-2 rounded-md border bg-muted px-2 py-1">
      //          <div className="flex items-center gap-2 overflow-hidden">
      //             <FileText className="size-4 shrink-0 text-muted-foreground" />
      //             <span className="max-w-[180px] truncate text-xs font-medium">
      //                {localFile!.name}
      //             </span>
      //          </div>

      //          <button
      //             type="button"
      //             onClick={clearSelection}
      //             className="cursor-pointer text-muted-foreground hover:text-destructive"
      //          >
      //             <X className="size-3.5" />
      //          </button>
      //       </div>
      //    );
      // }

      // Picked URL preview
      if (hasPickedUrl && pickedGroup) {
         const Icon = groupIcons[pickedGroup];
         const isImage = pickedGroup === 'images';

         return (
            <div className="relative inline-flex w-full items-center justify-between gap-2 rounded-md border bg-muted p-1 pr-2">
               <div className="flex items-center gap-2 overflow-hidden">
                  {isImage ? (
                     <img
                        src={pickedUrl!}
                        alt="preview"
                        className="h-8 w-14 shrink-0 rounded-sm object-cover"
                     />
                  ) : (
                     <Icon className="size-4 shrink-0 text-muted-foreground" />
                  )}
                  <span className="truncate text-xs font-medium">
                     {pickedName ?? pickedUrl}
                  </span>
               </div>

               <button
                  type="button"
                  onClick={clearSelection}
                  className="cursor-pointer text-muted-foreground hover:text-destructive"
               >
                  <X className="size-3.5" />
               </button>
            </div>
         );
      }

      // Default URL on edit form (no selection override yet)
      if (pickedUrl && !pickedGroup) {
         return (
            <div className="relative inline-flex w-full items-center justify-between gap-2 rounded-md border bg-muted p-1 pr-2">
               <div className="flex items-center gap-2 overflow-hidden">
                  <img
                     src={pickedUrl}
                     alt="current"
                     className="h-8 w-14 shrink-0 rounded-sm object-cover"
                  />
                  <span className="truncate text-xs text-muted-foreground">
                     Current File:{' '}
                     {pickedUrl.split('/').pop()?.split('?')[0] || 'Current'}
                  </span>
               </div>

               <button
                  type="button"
                  onClick={clearSelection}
                  className="shrink-0 cursor-pointer text-muted-foreground hover:text-destructive"
               >
                  <X className="size-3.5" />
               </button>
            </div>
         );
      }

      return null;
   };

   return (
      <div className={cn('space-y-2', className)}>
         {/* Label + "Use From Media Library" button */}
         <div className="flex items-center justify-between gap-2">
            <Label htmlFor={name}>{label}</Label>
            <button
               type="button"
               onClick={() => setPickerOpen(true)}
               className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-primary underline-offset-2 hover:underline"
            >
               <Library className="size-3.5" />
               Use From Library
            </button>
         </div>

         {/* Preview */}
         {hasSelection && (
            <div className="flex w-full items-center gap-2">
               {renderPreview()}
            </div>
         )}

         {/* Native file input — always present for the normal upload path */}
         <Input
            id={name}
            ref={fileInputRef}
            type="file"
            name={hasPickedUrl ? undefined : name}
            accept={buildAcceptAttr(accept)}
            onChange={handleFileChange}
            className={cn('cursor-pointer', hasPickedUrl && 'hidden')}
         />

         {/* Hidden URL field — picked up by Inertia <Form> automatically */}
         <input type="hidden" name={mediaUrlName} value={pickedUrl ?? ''} />

         {error && <InputError message={error} />}

         {/* Picker dialog */}
         <MediaPickerDialog
            open={pickerOpen}
            onOpenChange={setPickerOpen}
            onSelect={handlePickerSelect}
            accept={accept}
         />
      </div>
   );
}
