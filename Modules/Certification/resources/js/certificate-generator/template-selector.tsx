import { cn } from '@/lib/utils';
import { Eye, Palette } from 'lucide-react';
import CertificateThumbnail from './certificate-thumbnail';
import { certificateFrom } from './merge';
import { TEMPLATE_IDS } from './types';
import type {
   CertificateContent,
   ColorScheme,
   TemplateId,
   TemplateLabels,
} from './types';

const TEMPLATE_LABELS: Record<TemplateId, string> = {
   classic: 'Classic',
   academic: 'Academic',
   elegant: 'Elegant',
   modern: 'Modern',
};

const THUMB_WIDTH = 220;

interface TemplateSelectorProps {
   selected: TemplateId;
   onSelect: (id: TemplateId) => void;
   /** The template being authored, so each thumbnail previews real content */
   content: Partial<CertificateContent>;
   colorSchemes: Record<TemplateId, ColorScheme>;
   templateLabels: Record<TemplateId, TemplateLabels>;
   onOpenCustomizer: () => void;
   onScrollToPreview: () => void;
}

const TemplateSelector = ({
   selected,
   onSelect,
   content,
   colorSchemes,
   templateLabels,
   onOpenCustomizer,
   onScrollToPreview,
}: TemplateSelectorProps) => {
   // Short stand-ins keep the 220px thumbnails legible
   const thumbnailData = certificateFrom(content, {
      recipientName: 'Jane Smith',
      courseTitle: 'Web Development',
      date: 'March 30, 2026',
      score: '',
   });

   const activeScheme = colorSchemes[selected];
   const swatches = [
      activeScheme.borderColorPrimary,
      activeScheme.primary,
      activeScheme.accent,
   ];

   return (
      <div className="flex flex-col gap-3">
         {/* Template thumbnails — horizontal scroll on mobile */}
         <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-2">
            {TEMPLATE_IDS.map((id) => (
               <button
                  key={id}
                  type="button"
                  onClick={() => onSelect(id)}
                  aria-label={`Select ${TEMPLATE_LABELS[id]} template`}
                  aria-pressed={selected === id}
                  className={cn(
                     'flex shrink-0 cursor-pointer snap-start flex-col items-center gap-2 rounded-xl transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                     selected === id
                        ? 'ring-2 ring-primary'
                        : 'ring-1 ring-border hover:ring-foreground/20',
                  )}
               >
                  <CertificateThumbnail
                     template={id}
                     data={thumbnailData}
                     colorScheme={colorSchemes[id]}
                     templateLabels={templateLabels[id]}
                     width={THUMB_WIDTH}
                     className="rounded-t-lg"
                  />

                  <div
                     className={cn(
                        'w-full rounded-b-xl py-2 text-center text-xs font-semibold',
                        selected === id
                           ? 'bg-primary/10 text-primary'
                           : 'bg-muted text-muted-foreground',
                     )}
                  >
                     {TEMPLATE_LABELS[id]}
                     {selected === id && <span className="ml-1.5">✓</span>}
                  </div>
               </button>
            ))}
         </div>

         <div className="flex flex-col items-start justify-start gap-2 sm:flex-row">
            <button
               type="button"
               onClick={onOpenCustomizer}
               className="flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm text-muted-foreground shadow-sm transition hover:border-primary/40 hover:bg-accent hover:text-foreground"
            >
               <Palette className="h-4 w-4" />
               Edit colors
               <span className="ml-1 flex gap-1">
                  {swatches.map((color, index) => (
                     <span
                        key={index}
                        className="inline-block h-3.5 w-3.5 rounded-full border border-background shadow-sm"
                        style={{ background: color }}
                     />
                  ))}
               </span>
            </button>

            {/* Jump to the preview — it is not sticky beside the form on mobile */}
            <button
               type="button"
               onClick={onScrollToPreview}
               className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm text-muted-foreground shadow-sm transition hover:border-primary/40 hover:bg-accent hover:text-foreground lg:hidden"
            >
               <Eye className="h-4 w-4" />
               Live preview
            </button>
         </div>
      </div>
   );
};

export default TemplateSelector;
