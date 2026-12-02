// Marksheet dimensions (A4 portrait ratio: 210×297mm → 820×1160px at ~99ppi)
export const SHEET_WIDTH = 820;
export const SHEET_HEIGHT = 1160;

import { ensureFontsLoaded } from '../certificate-generator/utils';
import type { MarksheetColorScheme, MarksheetDesignId } from './types';

// Re-exported so callers only need one import for both generators — the
// fonts used across marksheet designs (Lato, Libre Baskerville, Cormorant
// Garamond) are already part of the shared certificate font stylesheet.
export { ensureFontsLoaded };

export const DEFAULT_COLOR_SCHEMES: Record<
   MarksheetDesignId,
   MarksheetColorScheme
> = {
   classic: {
      primary: '#1e40af',
      secondary: '#475569',
      accent: '#dbeafe',
      background: '#ffffff',
      borderColor: '#2563eb',
      headerFont: "'Lato', sans-serif",
      bodyFont: "'Lato', sans-serif",
      headerFontSize: 26,
      institutionFontSize: 15,
      labelFontSize: 12,
      valueFontSize: 17,
      tableHeaderFontSize: 14,
      tableCellFontSize: 14,
      footerFontSize: 12,
   },
   academic: {
      primary: '#1a3a5c',
      secondary: '#334155',
      accent: '#e8edf1',
      background: '#f7f9fb',
      borderColor: '#1a3a5c',
      headerFont: "'Libre Baskerville', Georgia, serif",
      bodyFont: "'Lato', sans-serif",
      headerFontSize: 24,
      institutionFontSize: 15,
      labelFontSize: 11,
      valueFontSize: 16,
      tableHeaderFontSize: 13,
      tableCellFontSize: 14,
      footerFontSize: 11,
   },
   elegant: {
      primary: '#6b21a8',
      secondary: '#3f2d4d',
      accent: '#f3e8ff',
      background: '#fdf9ff',
      borderColor: '#c026d3',
      headerFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Cormorant Garamond', Georgia, serif",
      headerFontSize: 30,
      institutionFontSize: 16,
      labelFontSize: 12,
      valueFontSize: 18,
      tableHeaderFontSize: 14,
      tableCellFontSize: 15,
      footerFontSize: 13,
   },
   modern: {
      primary: '#047857',
      secondary: '#1f2937',
      accent: '#d1fae5',
      background: '#f8fefb',
      borderColor: '#10b981',
      headerFont: "'Lato', sans-serif",
      bodyFont: "'Lato', sans-serif",
      headerFontSize: 26,
      institutionFontSize: 14,
      labelFontSize: 11,
      valueFontSize: 17,
      tableHeaderFontSize: 13,
      tableCellFontSize: 14,
      footerFontSize: 11,
   },
};

/**
 * Uses html-to-image rather than html2canvas — see the equivalent
 * `captureCertificate()` in `certificate-generator/utils.ts` for why.
 */
async function captureMarksheet(
   element: HTMLElement,
): Promise<HTMLCanvasElement> {
   await ensureFontsLoaded();

   const { toCanvas } = await import('html-to-image');

   const prevTransform = element.style.transform;
   const prevTransformOrigin = element.style.transformOrigin;
   element.style.transform = 'none';
   element.style.transformOrigin = 'top left';

   try {
      return await toCanvas(element, {
         pixelRatio: 3,
         backgroundColor: '#ffffff',
         width: SHEET_WIDTH,
         height: SHEET_HEIGHT,
         cacheBust: true,
      });
   } finally {
      element.style.transform = prevTransform;
      element.style.transformOrigin = prevTransformOrigin;
   }
}

export async function generatePDF(
   element: HTMLElement,
   filename = 'marksheet.pdf',
): Promise<void> {
   const canvas = await captureMarksheet(element);
   const imgData = canvas.toDataURL('image/jpeg', 0.97);

   const { default: jsPDF } = await import('jspdf');
   const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
   });

   const pdfW = pdf.internal.pageSize.getWidth();
   const pdfH = pdf.internal.pageSize.getHeight();
   pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
   pdf.save(filename);
}

export async function generatePNG(
   element: HTMLElement,
   filename = 'marksheet.png',
): Promise<void> {
   const canvas = await captureMarksheet(element);

   const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/png'),
   );

   if (!blob) {
      throw new Error('Failed to encode the marksheet as a PNG.');
   }

   const url = URL.createObjectURL(blob);
   const anchor = document.createElement('a');
   anchor.href = url;
   anchor.download = filename;
   document.body.appendChild(anchor);
   anchor.click();
   document.body.removeChild(anchor);
   URL.revokeObjectURL(url);
}

export function sanitizeFilename(name: string): string {
   return name.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'marksheet';
}
