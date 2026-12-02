import { forwardRef, useEffect, useRef, useState } from 'react';
import AcademicMarksheet from './templates/academic-marksheet';
import ClassicMarksheet from './templates/classic-marksheet';
import ElegantMarksheet from './templates/elegant-marksheet';
import ModernMarksheet from './templates/modern-marksheet';
import type {
   MarksheetColorScheme,
   MarksheetData,
   MarksheetDesignId,
   RenderContext,
} from './types';
import { ensureFontsLoaded, SHEET_HEIGHT, SHEET_WIDTH } from './utils';

interface MarksheetPreviewProps extends RenderContext {
   design: MarksheetDesignId;
   data: MarksheetData;
   colorScheme: MarksheetColorScheme;
}

/**
 * Renders a marksheet at its native 820×1160 and scales it down to fill the
 * available width. The inner, full-size div is exposed via `ref` so
 * `generatePDF()` / `generatePNG()` can capture it at full resolution.
 */
const MarksheetPreview = forwardRef<HTMLDivElement, MarksheetPreviewProps>(
   ({ design, data, colorScheme, isCapturing }, ref) => {
      const containerRef = useRef<HTMLDivElement>(null);
      const [scale, setScale] = useState(1);

      useEffect(() => {
         ensureFontsLoaded();
      }, []);

      useEffect(() => {
         const container = containerRef.current;

         if (!container) {
            return;
         }

         const observer = new ResizeObserver(([entry]) => {
            setScale(entry.contentRect.width / SHEET_WIDTH);
         });

         observer.observe(container);

         return () => observer.disconnect();
      }, []);

      const context = { isCapturing };
      const designMap: Record<MarksheetDesignId, React.ReactNode> = {
         classic: (
            <ClassicMarksheet
               {...data}
               colorScheme={colorScheme}
               {...context}
            />
         ),
         modern: (
            <ModernMarksheet {...data} colorScheme={colorScheme} {...context} />
         ),
         elegant: (
            <ElegantMarksheet
               {...data}
               colorScheme={colorScheme}
               {...context}
            />
         ),
         academic: (
            <AcademicMarksheet
               {...data}
               colorScheme={colorScheme}
               {...context}
            />
         ),
      };

      return (
         <div
            ref={containerRef}
            aria-label="Marksheet preview"
            style={{
               width: '100%',
               height: Math.round(SHEET_HEIGHT * scale),
               position: 'relative',
               overflow: 'hidden',
               borderRadius: 12,
               background: '#ffffff',
               border: `1px solid ${colorScheme.borderColor}`,
               boxShadow:
                  '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            }}
         >
            <div
               ref={ref}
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
               {designMap[design]}
            </div>
         </div>
      );
   },
);

MarksheetPreview.displayName = 'MarksheetPreview';

export default MarksheetPreview;
