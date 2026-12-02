// Certificate dimensions (A4 landscape ratio: 297×210mm → 960×679px at 82ppi)
export const CERT_WIDTH = 960;
export const CERT_HEIGHT = 679;

import type {
   TemplateId,
   ColorScheme,
   ColorSchemeLabel,
   TemplateLabels,
} from './types';

export interface DecoOption {
   id: string;
   label: string;
   /** Path relative to /public (used as CSS background-image url) */
   src?: string;
}

export const BACKGROUND_PATTERNS: DecoOption[] = [
   { id: '', label: 'None' },
   {
      id: 'pattern-1',
      label: 'Pattern 1',
      src: '/assets/images/certificate/pattern-1.svg',
   },
];

/** Font option used in all three font pickers (signature, name, subtitle) */
export interface ScriptFontOption {
   value: string; // full CSS font-family string
   label: string; // display name
   group: 'script' | 'serif' | 'sans';
}

/** Shared font list — script, serif, and sans options for all three pickers */
export const SCRIPT_FONT_OPTIONS: ScriptFontOption[] = [
   // ── Script / handwriting ──────────────────────────────────────────
   { value: "'Alex Brush', cursive", label: 'Alex Brush', group: 'script' },
   {
      value: "'Dancing Script', cursive",
      label: 'Dancing Script',
      group: 'script',
   },
   { value: "'Great Vibes', cursive", label: 'Great Vibes', group: 'script' },
   { value: "'Pacifico', cursive", label: 'Pacifico', group: 'script' },
   { value: "'Satisfy', cursive", label: 'Satisfy', group: 'script' },
   { value: "'Sacramento', cursive", label: 'Sacramento', group: 'script' },
   // ── Serif ─────────────────────────────────────────────────────────
   {
      value: "'Cormorant Garamond', Georgia, serif",
      label: 'Cormorant Garamond',
      group: 'serif',
   },
   {
      value: "'Libre Baskerville', Georgia, serif",
      label: 'Libre Baskerville',
      group: 'serif',
   },
   // ── Sans-serif ────────────────────────────────────────────────────
   { value: "'Lato', sans-serif", label: 'Lato', group: 'sans' },
];

export const BORDER_DECORS: DecoOption[] = [
   { id: '', label: 'None' },
   {
      id: 'border-classic',
      label: 'Classic',
      src: '/assets/images/certificate/border-classic.svg',
   },
   {
      id: 'border-elegant',
      label: 'Elegant',
      src: '/assets/images/certificate/border-elegant.svg',
   },
   {
      id: 'border-modern',
      label: 'Modern',
      src: '/assets/images/certificate/border-modern.svg',
   },
   {
      id: 'border-decor-1',
      label: 'Ornate',
      src: '/assets/images/certificate/border-decor-1.svg',
   },
   {
      id: 'border-decor-2',
      label: 'Ornate 2',
      src: '/assets/images/certificate/border-decor-2.svg',
   },
   {
      id: 'border-minimal-1',
      label: 'Minimal',
      src: '/assets/images/certificate/border-mininal-1.svg',
   },
];

export const DEFAULT_COLOR_SCHEMES: Record<TemplateId, ColorScheme> = {
   classic: {
      borderColorPrimary: '#c9952a', // outer frame rect
      borderColorSecondary: '#e1c58a', // inner frame rect
      borderColorAccent: '#d8b366', // star ornaments / gradient mid stop
      primary: '#b28815',
      accent: '#c9a64e',
      background: '#fdfaf3',
      text: '#5a4a2f',
      backgroundPattern: '',
      borderDecor: 'border-decor-1',
      scriptFont: "'Dancing Script', cursive",
      nameFont: "'Great Vibes', cursive",
      subtitleFont: "'Great Vibes', cursive",
      bodyFont: "'Libre Baskerville', Georgia, serif",
      nameFontSize: 44,
      subtitleFontSize: 24,
      scriptFontSize: 18,
      titleFontSize: 14,
      courseFontSize: 20,
      organizationFontSize: 20,
      extraInfoFontSize: 20,
      labelFontSize: 10,
      bodyFontSize: 12,
   },
   academic: {
      borderColorPrimary: '#1a3a5c', // primary border frame
      borderColorSecondary: '#8ba8c0', // secondary border element
      borderColorAccent: '#8ba8c0', // accent ornaments
      primary: '#1a3a5c',
      accent: '#8ba8c0',
      background: '#e8edf1',
      text: '#1c2d3e',
      backgroundPattern: '',
      borderDecor: 'border-minimal-1',
      scriptFont: "'Dancing Script', cursive",
      nameFont: "'Dancing Script', cursive",
      subtitleFont: "'Dancing Script', cursive",
      bodyFont: "'Dancing Script', cursive",
      nameFontSize: 58,
      subtitleFontSize: 24,
      scriptFontSize: 20,
      titleFontSize: 14,
      courseFontSize: 24,
      organizationFontSize: 24,
      extraInfoFontSize: 20,
      labelFontSize: 14,
      bodyFontSize: 13,
   },
   modern: {
      borderColorPrimary: '#059669', // left bar
      borderColorSecondary: '#d1fae5', // thin secondary bar
      borderColorAccent: '#d1fae5', // corner circle
      primary: '#059669',
      accent: '#d1fae5',
      background: '#ffffff',
      text: '#111827',
      backgroundPattern: '',
      borderDecor: 'border-modern',
      scriptFont: "'Dancing Script', cursive",
      nameFont: "'Lato', sans-serif",
      subtitleFont: "'Lato', sans-serif",
      bodyFont: "'Lato', sans-serif",
      nameFontSize: 52,
      subtitleFontSize: 18,
      scriptFontSize: 20,
      titleFontSize: 16,
      courseFontSize: 24,
      organizationFontSize: 24,
      extraInfoFontSize: 20,
      labelFontSize: 10,
      bodyFontSize: 13,
   },
   elegant: {
      borderColorPrimary: '#c9952a', // outer frame rect
      borderColorSecondary: '#e8c87a', // inner frame rect
      borderColorAccent: '#c9952a', // star + diamond ornaments
      primary: '#c9952a',
      accent: '#e8c87a',
      background: '#fdf8ef',
      text: '#3d2700',
      backgroundPattern: '',
      borderDecor: 'border-elegant',
      scriptFont: "'Dancing Script', cursive",
      nameFont: "'Dancing Script', cursive",
      subtitleFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Cormorant Garamond', Georgia, serif",
      nameFontSize: 60,
      subtitleFontSize: 18,
      scriptFontSize: 20,
      titleFontSize: 13,
      courseFontSize: 20,
      organizationFontSize: 20,
      extraInfoFontSize: 20,
      labelFontSize: 9,
      bodyFontSize: 14,
   },
};

export const COLOR_SCHEME_LABELS: Record<TemplateId, ColorSchemeLabel> = {
   classic: {
      borderColorPrimary: 'Border Primary',
      borderColorSecondary: 'Border Secondary',
      borderColorAccent: 'Border Accent',
      primary: 'Headings & Titles',
      accent: 'Ornament Lines',
      background: 'Background',
      text: 'Body Text',
   },
   modern: {
      borderColorPrimary: 'Border Primary',
      borderColorSecondary: 'Border Secondary',
      borderColorAccent: 'Border Accent',
      primary: 'Headings & Lines',
      accent: 'Bottom Separator',
      background: 'Background',
      text: 'Body Text',
   },
   elegant: {
      borderColorPrimary: 'Border Primary',
      borderColorSecondary: 'Border Secondary',
      borderColorAccent: 'Border Accent',
      primary: 'Ornament Lines',
      accent: 'Inner Accent',
      background: 'Background',
      text: 'All Text',
   },
   academic: {
      borderColorPrimary: 'Border Primary',
      borderColorSecondary: 'Border Secondary',
      borderColorAccent: 'Border Accent',
      primary: 'University Name & Lines',
      accent: 'Accent Highlights',
      background: 'Background',
      text: 'Body Text',
   },
};

export const DEFAULT_TEMPLATE_LABELS: Record<TemplateId, TemplateLabels> = {
   classic: {
      organizationLabel: 'Organization',
      instructorLabel: 'Instructor',
      dateLabel: 'Date Issued',
   },
   modern: {
      organizationLabel: 'Issued by',
      instructorLabel: 'Instructor',
      dateLabel: 'Date',
   },
   elegant: {
      organizationLabel: 'Issued by',
      instructorLabel: 'Instructor',
      dateLabel: 'Date',
   },
   academic: {
      organizationLabel: "Dean's Signature",
      instructorLabel: 'Chairman',
      dateLabel: 'Date Issued',
   },
};

/**
 * Webfonts needed by the templates. Served from bunny.net, which the app
 * already uses for its UI font (see resources/views/app.blade.php).
 */
const CERT_FONTS_URL =
   'https://fonts.bunny.net/css?family=alex-brush:400|cormorant-garamond:300,400,600,400i|dancing-script:600,700|great-vibes:400|lato:300,400,700|libre-baskerville:400,400i,700|pacifico:400|sacramento:400|satisfy:400&display=swap';

let fontsLoaded = false;

export async function ensureFontsLoaded(): Promise<void> {
   if (fontsLoaded) {
      return;
   }

   // Inject the font stylesheet if not already present
   const existingLink = document.querySelector('link[data-cert-fonts="true"]');

   if (!existingLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CERT_FONTS_URL;
      link.setAttribute('data-cert-fonts', 'true');
      document.head.appendChild(link);
   }

   // Wait for all fonts to be ready
   await document.fonts.ready;
   // Small buffer for rendering engine to apply fonts
   await new Promise<void>((r) => setTimeout(r, 300));
   fontsLoaded = true;
}

/**
 * Rasterises the certificate element at 3× for print-quality output.
 *
 * Uses html-to-image rather than html2canvas: it serialises the DOM into an
 * SVG `<foreignObject>` and lets the browser rasterise it, instead of
 * re-implementing CSS painting in JS — a fraction of the bundle size, and
 * CSS colour functions like `oklch()` (which Tailwind v4 emits throughout
 * the surrounding dashboard) are handled natively rather than needing a
 * bundled parser.
 *
 * The logo is drawn from `logo_path`, a same-origin Media Library URL, so it
 * embeds without CORS trouble. Moving logo storage to a different origin
 * (S3/CDN) would require CORS headers on that bucket to embed correctly.
 */
async function captureCertificate(
   element: HTMLElement,
): Promise<HTMLCanvasElement> {
   await ensureFontsLoaded();

   const { toCanvas } = await import('html-to-image');

   // The preview element has a CSS transform:scale() applied for the live preview.
   // Temporarily reset it to capture at the full native 960×679 dimensions.
   const prevTransform = element.style.transform;
   const prevTransformOrigin = element.style.transformOrigin;
   element.style.transform = 'none';
   element.style.transformOrigin = 'top left';

   try {
      return await toCanvas(element, {
         pixelRatio: 3, // 3× resolution for sharp print quality
         backgroundColor: '#ffffff', // must be opaque — JPEG has no alpha channel
         width: CERT_WIDTH,
         height: CERT_HEIGHT,
         cacheBust: true,
      });
   } finally {
      // Restore the display transform even if the capture threw
      element.style.transform = prevTransform;
      element.style.transformOrigin = prevTransformOrigin;
   }
}

export async function generatePDF(
   element: HTMLElement,
   filename = 'certificate.pdf',
): Promise<void> {
   const canvas = await captureCertificate(element);
   const imgData = canvas.toDataURL('image/jpeg', 0.97);

   const { default: jsPDF } = await import('jspdf');
   const pdf = new jsPDF({
      orientation: 'landscape',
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
   filename = 'certificate.png',
): Promise<void> {
   const canvas = await captureCertificate(element);

   const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/png'),
   );

   if (!blob) {
      throw new Error('Failed to encode the certificate as a PNG.');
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
   return name.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'certificate';
}
