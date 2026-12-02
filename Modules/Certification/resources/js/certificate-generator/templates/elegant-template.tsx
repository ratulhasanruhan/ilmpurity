import { OrnamentDivider2 } from '../decor-elements/ornament-divider-2';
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

interface Props extends CertificateData, RenderContext {
   colorScheme?: ColorScheme;
   templateLabels?: TemplateLabels;
}

export default function ElegantTemplate({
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
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.elegant;
   const l = templateLabels ?? DEFAULT_TEMPLATE_LABELS.elegant;

   const title = certificateTitle || 'Certificate of Completion';
   const name = recipientName || 'Recipient Name';
   const course = courseTitle || 'Course Title';
   const sub = subtitle || 'has successfully completed';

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
            justifyContent: 'center',
            padding: '40px 72px',
            textAlign: 'center',
         }}
      >
         {/* Decoration layers */}
         <DecoLayers
            backgroundPattern={c.backgroundPattern}
            borderDecor={c.borderDecor}
            borderColorPrimary={c.borderColorPrimary}
            borderColorSecondary={c.borderColorSecondary}
            borderColorAccent={c.borderColorAccent}
         />

         {/* Content */}
         <div
            style={{
               position: 'relative',
               zIndex: 3,
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               gap: 0,
               width: '100%',
            }}
         >
            {/* Logo */}
            {logoDataUrl && (
               <img
                  src={logoDataUrl}
                  alt="Logo"
                  style={{
                     maxHeight: 50,
                     maxWidth: 150,
                     objectFit: 'contain',
                     paddingBottom: isCapturing ? 0 : 4,
                  }}
               />
            )}

            {/* Top Ornament */}
            <OrnamentDivider2
               color={c.primary}
               width={220}
               height={60}
               style={{ paddingBottom: 0, marginBottom: isCapturing ? -10 : 0 }}
            />

            {/* Certificate title */}
            <div
               style={{
                  fontSize: c.titleFontSize,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: c.text,
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 400,
                  marginBottom: 18,
                  opacity: 0.7,
               }}
            >
               {title}
            </div>

            {/* Intro line — this template has no default phrasing, so it only
            appears when the author supplies one */}
            {introText && (
               <div
                  style={{
                     fontFamily: c.bodyFont,
                     fontSize: c.bodyFontSize,
                     color: c.text,
                     fontStyle: 'italic',
                     marginBottom: 10,
                     opacity: 0.8,
                  }}
               >
                  {introText}
               </div>
            )}

            {/* Subtitle */}
            <div
               style={{
                  fontFamily: c.subtitleFont,
                  fontSize: c.subtitleFontSize,
                  color: c.text,
                  fontStyle: 'italic',
                  fontWeight: 300,
                  paddingBottom: isCapturing ? 0 : 10,
                  opacity: 0.8,
               }}
            >
               {sub}
            </div>

            {/* Recipient name */}
            <div
               style={{
                  fontFamily: c.nameFont,
                  fontSize: c.nameFontSize,
                  color: c.text,
                  lineHeight: 1.1,
                  paddingBottom: isCapturing ? 24 : 16,
                  letterSpacing: '0.02em',
               }}
            >
               {name}
            </div>

            {/* Course */}
            <div
               style={{
                  fontSize: c.courseFontSize,
                  color: c.text,
                  fontWeight: 600,
                  marginBottom: isCapturing ? 16 : 8,
                  letterSpacing: '0.02em',
               }}
            >
               {course}
            </div>

            {/* Extra info */}
            {extraInfo && (
               <div
                  style={{
                     fontSize: c.extraInfoFontSize,
                     color: c.text,
                     opacity: 0.6,
                     letterSpacing: '0.08em',
                     fontFamily: "'Lato', sans-serif",
                     paddingBottom: isCapturing ? 18 : 10,
                  }}
               >
                  {extraInfo}
               </div>
            )}

            {/* Ornament */}
            <OrnamentDivider2
               color={c.primary}
               width={220}
               height={60}
               style={{ paddingBottom: 24 }}
            />

            {/* Bottom row */}
            <div
               style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 48,
                  alignItems: 'flex-end',
               }}
            >
               {organization && (
                  <div style={{ textAlign: 'center' }}>
                     <div
                        style={{
                           borderBottom: `1px solid ${c.primary}`,
                           paddingBottom: isCapturing ? 12 : 4,
                           marginBottom: isCapturing ? 0 : 6,
                           fontFamily: c.scriptFont,
                           fontSize: c.scriptFontSize,
                           color: c.text,
                        }}
                     >
                        {organization}
                     </div>
                     <div
                        style={{
                           fontSize: c.labelFontSize,
                           color: c.text,
                           textTransform: 'uppercase',
                           letterSpacing: '0.15em',
                           fontFamily: "'Lato', sans-serif",
                           opacity: 0.6,
                        }}
                     >
                        {l.organizationLabel}
                     </div>
                  </div>
               )}

               {instructorName && (
                  <div style={{ textAlign: 'center' }}>
                     <div
                        style={{
                           borderBottom: `1px solid ${c.primary}`,
                           paddingBottom: isCapturing ? 12 : 4,
                           marginBottom: isCapturing ? 0 : 6,
                           fontFamily: c.scriptFont,
                           fontSize: c.scriptFontSize,
                           color: c.text,
                        }}
                     >
                        {instructorName}
                     </div>
                     <div
                        style={{
                           fontSize: c.labelFontSize,
                           color: c.text,
                           textTransform: 'uppercase',
                           letterSpacing: '0.15em',
                           fontFamily: "'Lato', sans-serif",
                           opacity: 0.6,
                        }}
                     >
                        {l.instructorLabel}
                     </div>
                  </div>
               )}

               {date && (
                  <div style={{ textAlign: 'center' }}>
                     <div
                        style={{
                           borderBottom: `1px solid ${c.primary}`,
                           paddingBottom: isCapturing ? 12 : 4,
                           marginBottom: isCapturing ? 0 : 6,
                           fontFamily: c.scriptFont,
                           fontSize: c.scriptFontSize,
                           color: c.text,
                        }}
                     >
                        {date}
                     </div>
                     <div
                        style={{
                           fontSize: c.labelFontSize,
                           color: c.text,
                           textTransform: 'uppercase',
                           letterSpacing: '0.15em',
                           fontFamily: "'Lato', sans-serif",
                           opacity: 0.6,
                        }}
                     >
                        {l.dateLabel}
                     </div>
                  </div>
               )}
            </div>
         </div>
      </div>
   );
}
