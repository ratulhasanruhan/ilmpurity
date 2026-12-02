import { forwardRef, useEffect, useRef, useState } from 'react';
import AcademicTemplate from './templates/academic-template';
import ClassicTemplate from './templates/classic-template';
import ElegantTemplate from './templates/elegant-template';
import ModernTemplate from './templates/modern-template';
import type {
   CertificateData,
   ColorScheme,
   RenderContext,
   TemplateId,
   TemplateLabels,
} from './types';
import { CERT_HEIGHT, CERT_WIDTH, ensureFontsLoaded } from './utils';

interface CertificatePreviewProps extends RenderContext {
   template: TemplateId;
   data: CertificateData;
   colorScheme: ColorScheme;
   templateLabels: TemplateLabels;
}

/**
 * Renders a certificate at its native 960×679 and scales it down to fill the
 * available width. The inner, full-size div is exposed via `ref` so
 * `generatePDF()` / `generatePNG()` can capture it at full resolution.
 */
const CertificatePreview = forwardRef<HTMLDivElement, CertificatePreviewProps>(
   ({ template, data, colorScheme, templateLabels, isCapturing }, ref) => {
      const containerRef = useRef<HTMLDivElement>(null);
      const [scale, setScale] = useState(1);

      // Fonts pre-load as soon as the preview mounts, so the first render
      // already shows the real typefaces
      useEffect(() => {
         ensureFontsLoaded();
      }, []);

      // Dynamically scale the fixed-size certificate to fill its container
      useEffect(() => {
         const container = containerRef.current;

         if (!container) {
            return;
         }

         const observer = new ResizeObserver(([entry]) => {
            setScale(entry.contentRect.width / CERT_WIDTH);
         });

         observer.observe(container);

         return () => observer.disconnect();
      }, []);

      const context = { isCapturing };
      const templateMap: Record<TemplateId, React.ReactNode> = {
         classic: (
            <ClassicTemplate
               {...data}
               colorScheme={colorScheme}
               templateLabels={templateLabels}
               {...context}
            />
         ),
         modern: (
            <ModernTemplate
               {...data}
               colorScheme={colorScheme}
               templateLabels={templateLabels}
               {...context}
            />
         ),
         elegant: (
            <ElegantTemplate
               {...data}
               colorScheme={colorScheme}
               templateLabels={templateLabels}
               {...context}
            />
         ),
         academic: (
            <AcademicTemplate
               {...data}
               colorScheme={colorScheme}
               templateLabels={templateLabels}
               {...context}
            />
         ),
      };

      return (
         <div
            ref={containerRef}
            aria-label="Certificate preview"
            style={{
               width: '100%',
               height: Math.round(CERT_HEIGHT * scale),
               position: 'relative',
               overflow: 'hidden',
               borderRadius: 12,
               // Explicit — the certificate is a document and must stay light
               // regardless of the dashboard theme, and the capture needs an
               // opaque backdrop.
               background: '#ffffff',
               boxShadow:
                  '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            }}
         >
            <div
               ref={ref}
               style={{
                  width: CERT_WIDTH,
                  height: CERT_HEIGHT,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                  position: 'absolute',
                  top: 0,
                  left: 0,
               }}
            >
               {templateMap[template]}
            </div>
         </div>
      );
   },
);

CertificatePreview.displayName = 'CertificatePreview';

export default CertificatePreview;
