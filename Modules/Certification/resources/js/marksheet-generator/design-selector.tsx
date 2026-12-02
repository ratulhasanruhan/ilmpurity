import { cn } from '@/lib/utils';
import { Eye, Palette } from 'lucide-react';
import MarksheetThumbnail from './marksheet-thumbnail';
import { marksheetFrom } from './merge';
import { MARKSHEET_DESIGN_IDS } from './types';
import type {
   MarksheetColorScheme,
   MarksheetContent,
   MarksheetDesignId,
} from './types';

const DESIGN_LABELS: Record<MarksheetDesignId, string> = {
   classic: 'Classic',
   academic: 'Academic',
   elegant: 'Elegant',
   modern: 'Modern',
};

const THUMB_WIDTH = 180;

interface DesignSelectorProps {
   selected: MarksheetDesignId;
   onSelect: (id: MarksheetDesignId) => void;
   /** The template being authored, so each thumbnail previews real content */
   content: Partial<MarksheetContent>;
   colorSchemes: Record<MarksheetDesignId, MarksheetColorScheme>;
   onOpenCustomizer: () => void;
   onScrollToPreview: () => void;
}

const DesignSelector = ({
   selected,
   onSelect,
   content,
   colorSchemes,
   onOpenCustomizer,
   onScrollToPreview,
}: DesignSelectorProps) => {
   const thumbnailData = marksheetFrom(content, {
      studentName: 'Jane Smith',
      courseName: 'Web Development',
      completionDate: 'March 30, 2026',
   });

   const activeScheme = colorSchemes[selected];
   const swatches = [
      activeScheme.primary,
      activeScheme.accent,
      activeScheme.borderColor,
   ];

   return (
      <div className="flex flex-col gap-3">
         <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-2">
            {MARKSHEET_DESIGN_IDS.map((id) => (
               <button
                  key={id}
                  type="button"
                  onClick={() => onSelect(id)}
                  aria-label={`Select ${DESIGN_LABELS[id]} design`}
                  aria-pressed={selected === id}
                  className={cn(
                     'flex shrink-0 cursor-pointer snap-start flex-col items-center gap-2 rounded-xl transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                     selected === id
                        ? 'ring-2 ring-primary'
                        : 'ring-1 ring-border hover:ring-foreground/20',
                  )}
               >
                  <MarksheetThumbnail
                     design={id}
                     data={thumbnailData}
                     colorScheme={colorSchemes[id]}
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
                     {DESIGN_LABELS[id]}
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

export default DesignSelector;
