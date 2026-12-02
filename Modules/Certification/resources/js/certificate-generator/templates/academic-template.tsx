import type {
   CertificateData,
   ColorScheme,
   TemplateLabels,
   RenderContext,
} from '../types';
import {
   CERT_WIDTH,
   CERT_HEIGHT,
   DEFAULT_COLOR_SCHEMES,
   DEFAULT_TEMPLATE_LABELS,
} from '../utils';
import DecoLayers from './deco-layers';

/** Convert a hex colour string to rgba() so we can control opacity without affecting text. */
function hexToRgba(hex: string, alpha: number): string {
   const full = hex.replace(/^#([a-f\d])([a-f\d])([a-f\d])$/i, '#$1$1$2$2$3$3');
   const r = parseInt(full.slice(1, 3), 16);
   const g = parseInt(full.slice(3, 5), 16);
   const b = parseInt(full.slice(5, 7), 16);

   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

interface Props extends CertificateData, RenderContext {
   colorScheme?: ColorScheme;
   templateLabels?: TemplateLabels;
}

export default function AcademicTemplate({
   certificateTitle,
   recipientName,
   courseTitle,
   organization,
   date,
   instructorName,
   subtitle,
   logoDataUrl,
   score,
   duration,
   certificationId,
   validUntil,
   focusArea,
   menteeName,
   recognitionText,
   introText,
   colorScheme,
   templateLabels,
   isCapturing = false,
}: Props) {
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.academic;
   const l = templateLabels ?? DEFAULT_TEMPLATE_LABELS.academic;

   // Same pattern as every other template
   const title = certificateTitle || 'Certificate of Completion';
   const name = recipientName || 'Recipient Name';
   const course = courseTitle || 'Course Title';
   const sub = subtitle || 'The degree of';

   // Extra info row — same aggregation pattern as Classic / Modern / Elegant
   const extraInfo = [
      score,
      duration,
      certificationId,
      validUntil,
      focusArea,
      menteeName,
      recognitionText,
   ]
      .filter(Boolean)
      .join('  ·  ');

   return (
      <div
         style={{
            width: CERT_WIDTH,
            height: CERT_HEIGHT,
            background: c.background,
            fontFamily: "'Cormorant Garamond', 'Georgia', serif",
            position: 'relative',
            overflow: 'hidden',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '44px 88px 40px',
            textAlign: 'center',
         }}
      >
         <DecoLayers
            backgroundPattern={c.backgroundPattern}
            borderDecor={c.borderDecor}
            borderColorPrimary={c.borderColorPrimary}
            borderColorSecondary={c.borderColorSecondary}
            borderColorAccent={c.borderColorAccent}
         />

         <div
            style={{
               position: 'relative',
               zIndex: 2,
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               width: '100%',
               flex: 1,
               paddingTop: logoDataUrl ? '30px' : '60px',
            }}
         >
            {/* Logo */}
            {logoDataUrl && (
               <img
                  src={logoDataUrl}
                  alt="Logo"
                  style={{
                     maxHeight: 52,
                     maxWidth: 120,
                     objectFit: 'contain',
                     marginBottom: isCapturing ? 4 : 14,
                  }}
               />
            )}

            {/* Organization name — prominent header unique to academic layout */}
            {organization && (
               <div
                  style={{
                     fontSize: c.organizationFontSize,
                     fontWeight: 700,
                     letterSpacing: '0.14em',
                     textTransform: 'uppercase',
                     color: c.primary,
                     // lineHeight: 1.15,
                     paddingBottom: isCapturing ? 24 : 12,
                  }}
               >
                  {organization}
               </div>
            )}

            {/* Divider */}
            <div
               style={{
                  width: '55%',
                  height: 1,
                  background: c.primary,
                  opacity: 0.2,
                  marginBottom: isCapturing ? 12 : 18,
               }}
            />

            {/* Certificate title — small spaced caps */}
            <div
               style={{
                  fontSize: c.titleFontSize,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: c.text,
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  opacity: 0.45,
                  marginBottom: 14,
               }}
            >
               {title}
            </div>

            {/* "This certificate is presented to" — italic body line */}
            <div
               style={{
                  fontFamily: c.bodyFont,
                  fontSize: c.bodyFontSize,
                  color: c.text,
                  fontStyle: 'italic',
                  lineHeight: 1.65,
                  maxWidth: 560,
                  marginBottom: isCapturing ? 0 : 12,
                  opacity: 0.72,
                  fontWeight: 300,
               }}
            >
               {introText || 'This certificate is presented to'}
            </div>

            {/* Recipient name */}
            <div
               style={{
                  fontFamily: c.nameFont,
                  fontSize: c.nameFontSize,
                  color: c.text,
                  fontWeight: 400,
                  fontStyle: 'italic',
                  lineHeight: 1.05,
                  marginBottom: isCapturing ? 24 : 12,
                  letterSpacing: '0.01em',
               }}
            >
               {name}
            </div>

            {/* Subtitle — "The degree of" / "has successfully completed" / etc. */}
            <div
               style={{
                  fontFamily: c.subtitleFont,
                  fontSize: c.subtitleFontSize,
                  color: c.text,
                  fontStyle: 'italic',
                  opacity: 0.6,
                  marginBottom: 6,
                  fontWeight: 300,
               }}
            >
               {sub}
            </div>

            {/* Course / degree title */}
            <div
               style={{
                  fontSize: c.courseFontSize,
                  color: c.text,
                  fontWeight: 600,
                  letterSpacing: '0.01em',
                  marginBottom: extraInfo ? 8 : 0,
               }}
            >
               {course}
            </div>

            {/* Extra info — same aggregation as all other templates */}
            {extraInfo && (
               <div
                  style={{
                     fontSize: c.extraInfoFontSize,
                     color: c.text,
                     opacity: 0.5,
                     letterSpacing: '0.05em',
                     fontFamily: "'Lato', sans-serif",
                  }}
               >
                  {extraInfo}
               </div>
            )}

            {/* Bottom signature row — same conditional pattern as Classic / Elegant */}
            <div
               style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  width: '100%',
                  paddingTop: 40,
               }}
            >
               {/* Left — date */}
               {date && (
                  <div style={{ textAlign: 'center' }}>
                     <div
                        style={{
                           fontFamily: c.scriptFont,
                           fontSize: c.scriptFontSize,
                           color: c.text,
                           fontStyle: 'italic',
                           borderBottom: `1px solid ${hexToRgba(c.primary, 0.3)}`,
                           paddingBottom: 15,
                           marginBottom: 6,
                        }}
                     >
                        {date}
                     </div>
                     <div
                        style={{
                           fontSize: c.labelFontSize,
                           color: c.text,
                           textTransform: 'uppercase',
                           letterSpacing: '0.18em',
                           opacity: 0.7,
                           fontFamily: "'Lato', sans-serif",
                        }}
                     >
                        {l.dateLabel}
                     </div>
                  </div>
               )}

               {instructorName && date && <div style={{ width: 180 }}></div>}

               {/* Right — Dean's Signature */}
               {instructorName && (
                  <div style={{ textAlign: 'center', minWidth: 160 }}>
                     <div
                        style={{
                           fontFamily: c.scriptFont,
                           fontSize: c.scriptFontSize,
                           color: c.text,
                           borderBottom: `1px solid ${hexToRgba(c.primary, 0.3)}`,
                           paddingBottom: 15,
                           marginBottom: 6,
                        }}
                     >
                        {instructorName}
                     </div>
                     <div
                        style={{
                           fontSize: c.labelFontSize,
                           color: c.text,
                           textTransform: 'uppercase',
                           letterSpacing: '0.18em',
                           opacity: 0.7,
                           fontFamily: "'Lato', sans-serif",
                        }}
                     >
                        {l.organizationLabel}
                     </div>
                  </div>
               )}
            </div>
         </div>
      </div>
   );
}
