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

export default function ModernTemplate({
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
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.modern;
   const l = templateLabels ?? DEFAULT_TEMPLATE_LABELS.modern;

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
            fontFamily: "'Lato', 'DM Sans', system-ui, sans-serif",
            display: 'flex',
            overflow: 'hidden',
            boxSizing: 'border-box',
            position: 'relative',
            textAlign: 'left',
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

         {/* Main content — left padding accounts for the 14 px SVG bars (10 + 4) */}
         <div
            style={{
               flex: 1,
               padding: '44px 56px 40px 62px',
               display: 'flex',
               flexDirection: 'column',
               justifyContent: 'space-between',
               position: 'relative',
               zIndex: 2,
            }}
         >
            {/* Top row: Header + Logo */}
            <div
               style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  paddingBottom: 20,
               }}
            >
               <div>
                  <div
                     style={{
                        fontSize: c.titleFontSize,
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: c.primary,
                        fontWeight: 700,
                        paddingBottom: isCapturing ? 16 : 4,
                     }}
                  >
                     {title}
                  </div>
                  <div
                     style={{
                        width: 48,
                        height: 3,
                        background: c.primary,
                        borderRadius: 2,
                     }}
                  />
               </div>

               {logoDataUrl && (
                  <img
                     src={logoDataUrl}
                     alt="Logo"
                     style={{
                        maxHeight: 48,
                        maxWidth: 140,
                        objectFit: 'contain',
                     }}
                  />
               )}
            </div>

            {/* Middle: Recipient */}
            <div
               style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
               }}
            >
               <div
                  style={{
                     fontFamily: c.bodyFont,
                     fontSize: c.bodyFontSize,
                     color: c.text,
                     marginBottom: 8,
                     fontWeight: 300,
                     letterSpacing: '0.05em',
                     opacity: 0.6,
                  }}
               >
                  {introText || 'Awarded to'}
               </div>

               <div
                  style={{
                     fontFamily: c.nameFont,
                     fontSize: c.nameFontSize,
                     color: c.text,
                     fontWeight: 700,
                     lineHeight: 1.05,
                     paddingBottom: 12,
                     letterSpacing: '-1px',
                  }}
               >
                  {name}
               </div>

               <div
                  style={{
                     display: 'flex',
                     alignItems: 'center',
                     gap: 12,
                     paddingBottom: 12,
                  }}
               >
                  <div
                     style={{
                        width: 36,
                        height: 2,
                        background: c.primary,
                        position: 'relative',
                        top: isCapturing ? 10 : 0,
                     }}
                  />
                  <div
                     style={{
                        fontFamily: c.subtitleFont,
                        fontSize: c.subtitleFontSize,
                        color: c.text,
                        fontWeight: 300,
                        opacity: 0.6,
                     }}
                  >
                     {sub}
                  </div>
               </div>

               <div
                  style={{
                     fontSize: c.courseFontSize,
                     color: c.primary,
                     fontWeight: 700,
                     letterSpacing: '-0.3px',
                     paddingBottom: extraInfo ? 6 : 0,
                  }}
               >
                  {course}
               </div>

               {extraInfo && (
                  <div
                     style={{
                        fontSize: c.extraInfoFontSize,
                        color: c.text,
                        opacity: 0.5,
                        letterSpacing: '0.05em',
                     }}
                  >
                     {extraInfo}
                  </div>
               )}
            </div>

            {/* Bottom row */}
            <div
               style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: `1px solid ${c.accent}`,
                  paddingTop: 16,
                  gap: 12,
               }}
            >
               {organization && (
                  <div>
                     <div
                        style={{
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
                           letterSpacing: '0.1em',
                           opacity: 0.5,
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
                           letterSpacing: '0.1em',
                           opacity: 0.5,
                        }}
                     >
                        {l.instructorLabel}
                     </div>
                  </div>
               )}

               {date && (
                  <div style={{ textAlign: 'right' }}>
                     <div
                        style={{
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
                           letterSpacing: '0.1em',
                           opacity: 0.5,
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
