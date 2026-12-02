import { OrnamentDivider } from '../decor-elements/ornament-divider';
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

export default function ClassicTemplate({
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
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.classic;
   const l = templateLabels ?? DEFAULT_TEMPLATE_LABELS.classic;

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
            fontFamily: "'Libre Baskerville', Georgia, serif",
            position: 'relative',
            overflow: 'hidden',
            boxSizing: 'border-box',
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
               position: 'absolute',
               inset: 32,
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               justifyContent: 'center',
               gap: 0,
               textAlign: 'center',
               padding: '20px 60px',
               zIndex: 2,
            }}
         >
            {/* Logo */}
            {logoDataUrl && (
               <img
                  src={logoDataUrl}
                  alt="Logo"
                  style={{
                     maxHeight: 52,
                     maxWidth: 160,
                     objectFit: 'contain',
                     marginBottom: 14,
                  }}
               />
            )}

            {/* Certificate title */}
            <div
               style={{
                  fontSize: c.titleFontSize,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: c.primary,
                  fontWeight: 400,
                  paddingBottom: isCapturing ? 20 : 12,
               }}
            >
               {title}
            </div>

            {/* Accent divider */}
            <OrnamentDivider
               color={c.accent}
               width="100%"
               height={50}
               style={{ paddingBottom: isCapturing ? 0 : 4 }}
            />

            {/* Presented to */}
            <div
               style={{
                  fontFamily: c.bodyFont,
                  fontSize: c.bodyFontSize,
                  color: c.text,
                  fontStyle: 'italic',
                  marginBottom: 10,
               }}
            >
               {introText || 'This certificate is presented to'}
            </div>

            {/* Recipient name */}
            <div
               style={{
                  fontFamily: c.nameFont,
                  fontSize: c.nameFontSize,
                  color: c.primary,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  paddingBottom: 14,
                  letterSpacing: '-0.5px',
               }}
            >
               {name}
            </div>

            {/* Subtitle */}
            <div
               style={{
                  fontFamily: c.subtitleFont,
                  fontSize: c.subtitleFontSize,
                  color: c.text,
                  fontStyle: 'italic',
                  paddingBottom: 8,
               }}
            >
               {sub}
            </div>

            {/* Course */}
            <div
               style={{
                  fontSize: c.courseFontSize,
                  color: c.primary,
                  fontWeight: 700,
                  paddingBottom: extraInfo ? 8 : 22,
               }}
            >
               {course}
            </div>

            {/* Extra info (score, duration, certificationId, etc.) */}
            {extraInfo && (
               <div
                  style={{
                     fontSize: c.extraInfoFontSize,
                     color: c.text,
                     opacity: 0.7,
                     letterSpacing: '0.05em',
                     paddingBottom: 12,
                  }}
               >
                  {extraInfo}
               </div>
            )}

            {/* Accent divider */}
            <OrnamentDivider
               color={c.accent}
               width="100%"
               height={50}
               style={{ marginBottom: isCapturing ? 16 : 24 }}
            />

            {/* Footer row */}
            <div
               style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  alignItems: 'flex-end',
                  gap: 16,
               }}
            >
               {/* Left: Org */}
               <div style={{ textAlign: 'center', flex: 1 }}>
                  {organization && (
                     <>
                        <div
                           style={{
                              borderBottom: `1px solid ${c.accent}`,
                              paddingBottom: isCapturing ? 16 : 4,
                              marginBottom: isCapturing ? 0 : 8,
                              fontFamily: c.scriptFont,
                              fontSize: c.scriptFontSize,
                              color: c.primary,
                           }}
                        >
                           {organization}
                        </div>
                        <div
                           style={{
                              fontSize: c.labelFontSize,
                              color: c.text,
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              opacity: 0.7,
                           }}
                        >
                           {l.organizationLabel}
                        </div>
                     </>
                  )}
               </div>

               {/* Center: Instructor */}
               {instructorName && (
                  <div style={{ textAlign: 'center', flex: 1 }}>
                     <div
                        style={{
                           borderBottom: `1px solid ${c.accent}`,
                           paddingBottom: isCapturing ? 16 : 4,
                           marginBottom: isCapturing ? 0 : 8,
                           fontFamily: c.scriptFont,
                           fontSize: c.scriptFontSize,
                           color: c.primary,
                        }}
                     >
                        {instructorName}
                     </div>
                     <div
                        style={{
                           fontSize: c.labelFontSize,
                           color: c.text,
                           letterSpacing: '0.1em',
                           textTransform: 'uppercase',
                           opacity: 0.7,
                        }}
                     >
                        {l.instructorLabel}
                     </div>
                  </div>
               )}

               {/* Right: Date */}
               <div style={{ textAlign: 'center', flex: 1 }}>
                  {date && (
                     <>
                        <div
                           style={{
                              borderBottom: `1px solid ${c.accent}`,
                              paddingBottom: isCapturing ? 16 : 4,
                              marginBottom: isCapturing ? 0 : 8,
                              fontFamily: c.scriptFont,
                              fontSize: c.scriptFontSize,
                              color: c.primary,
                           }}
                        >
                           {date}
                        </div>
                        <div
                           style={{
                              fontSize: c.labelFontSize,
                              color: c.text,
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              opacity: 0.7,
                           }}
                        >
                           {l.dateLabel}
                        </div>
                     </>
                  )}
               </div>
            </div>
         </div>
      </div>
   );
}
