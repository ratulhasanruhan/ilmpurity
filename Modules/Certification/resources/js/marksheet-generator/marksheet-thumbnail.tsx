import AcademicMarksheet from './templates/academic-marksheet';
import ClassicMarksheet from './templates/classic-marksheet';
import ElegantMarksheet from './templates/elegant-marksheet';
import ModernMarksheet from './templates/modern-marksheet';
import type {
   MarksheetColorScheme,
   MarksheetData,
   MarksheetDesignId,
} from './types';
import { SHEET_HEIGHT, SHEET_WIDTH } from './utils';

interface MarksheetThumbnailProps {
   design: MarksheetDesignId;
   data: MarksheetData;
   colorScheme: MarksheetColorScheme;
   /** Rendered width in px; height follows the marksheet's aspect ratio */
   width: number;
   className?: string;
}

const DESIGN_COMPONENTS = {
   classic: ClassicMarksheet,
   academic: AcademicMarksheet,
   elegant: ElegantMarksheet,
   modern: ModernMarksheet,
} as const;

/**
 * A non-interactive, scaled-down render of a real marksheet design. Used for
 * the design picker cards and the admin list previews, so both show the
 * actual layout rather than an approximation of it.
 */
const MarksheetThumbnail = ({
   design,
   data,
   colorScheme,
   width,
   className,
}: MarksheetThumbnailProps) => {
   const scale = width / SHEET_WIDTH;
   const Design = DESIGN_COMPONENTS[design];

   return (
      <div
         className={className}
         style={{
            width,
            height: Math.round(SHEET_HEIGHT * scale),
            overflow: 'hidden',
            position: 'relative',
            background: '#ffffff',
            pointerEvents: 'none',
            userSelect: 'none',
         }}
      >
         <div
            style={{
               width: SHEET_WIDTH,
               height: SHEET_HEIGHT,
               transform: `scale(${scale})`,
               transformOrigin: 'top left',
               position: 'absolute',
               top: 0,
               left: 0,
            }}
         >
            <Design {...data} colorScheme={colorScheme} />
         </div>
      </div>
   );
};

export default MarksheetThumbnail;
