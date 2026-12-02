import type {
   MarksheetColorScheme,
   MarksheetData,
   RenderContext,
} from '../types';
import { DEFAULT_COLOR_SCHEMES } from '../utils';
import { SHEET_HEIGHT, SHEET_WIDTH } from '../utils';
import { MarksTable } from './marks-table';

interface Props extends MarksheetData, RenderContext {
   colorScheme?: MarksheetColorScheme;
}

const BAR_WIDTH = 16;

function InfoChip({
   label,
   value,
   c,
}: {
   label: string;
   value: string;
   c: MarksheetColorScheme;
}) {
   return (
      <div
         style={{
            borderRadius: 10,
            background: `${c.accent}60`,
            padding: '12px 16px',
         }}
      >
         <div
            style={{
               fontSize: c.labelFontSize,
               color: c.secondary,
               fontFamily: c.bodyFont,
            }}
         >
            {label}
         </div>
         <div
            style={{
               fontSize: c.valueFontSize,
               fontWeight: 700,
               color: c.primary,
               fontFamily: c.bodyFont,
            }}
         >
            {value}
         </div>
      </div>
   );
}

export default function ModernMarksheet({
   headerText,
   institutionName,
   footerText,
   logoDataUrl,
   studentName,
   courseName,
   completionDate,
   studentMarks,
   colorScheme,
}: Props) {
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.modern;

   return (
      <div
         style={{
            width: SHEET_WIDTH,
            height: SHEET_HEIGHT,
            background: c.background,
            fontFamily: c.bodyFont,
            boxSizing: 'border-box',
            position: 'relative',
            overflow: 'hidden',
         }}
      >
         {/* Left accent bar */}
         <div
            style={{
               position: 'absolute',
               top: 0,
               left: 0,
               bottom: 0,
               width: BAR_WIDTH,
               background: c.primary,
            }}
         />

         <div
            style={{
               padding: `52px 56px 52px ${56 + BAR_WIDTH}px`,
               height: '100%',
               boxSizing: 'border-box',
               display: 'flex',
               flexDirection: 'column',
            }}
         >
            {/* Header */}
            <div
               style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 8,
               }}
            >
               {logoDataUrl && (
                  <img
                     src={logoDataUrl}
                     alt="Logo"
                     style={{ height: 44, width: 44, objectFit: 'contain' }}
                  />
               )}
               <div
                  style={{
                     fontSize: c.headerFontSize,
                     fontWeight: 800,
                     color: c.primary,
                     fontFamily: c.headerFont,
                     letterSpacing: '-0.01em',
                  }}
               >
                  {headerText}
               </div>
            </div>
            <div
               style={{
                  fontSize: c.institutionFontSize,
                  color: c.secondary,
                  fontFamily: c.bodyFont,
                  marginBottom: 36,
               }}
            >
               {institutionName}
            </div>

            {/* Student info chips */}
            <div
               style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 14,
                  marginBottom: 40,
               }}
            >
               <InfoChip label="Student Name" value={studentName} c={c} />
               <InfoChip label="Course" value={courseName} c={c} />
               <InfoChip label="Completion Date" value={completionDate} c={c} />
               <InfoChip
                  label="Overall Grade"
                  value={`${studentMarks.overall.grade} (${studentMarks.overall.percentage}%)`}
                  c={c}
               />
            </div>

            {/* Marks table */}
            <div
               style={{
                  fontSize: c.headerFontSize * 0.58,
                  fontWeight: 700,
                  color: c.primary,
                  fontFamily: c.headerFont,
                  marginBottom: 12,
               }}
            >
               Marks Summary
            </div>
            <MarksTable
               studentMarks={studentMarks}
               colorScheme={c}
               variant="clean"
            />

            {/* Footer */}
            <div
               style={{
                  marginTop: 'auto',
                  paddingTop: 16,
                  borderTop: `1px solid ${c.accent}`,
                  textAlign: 'right',
               }}
            >
               <div
                  style={{
                     fontSize: c.footerFontSize,
                     color: c.secondary,
                     fontFamily: c.bodyFont,
                  }}
               >
                  {footerText}
               </div>
            </div>
         </div>
      </div>
   );
}
