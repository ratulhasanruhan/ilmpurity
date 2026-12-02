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

function InfoField({
   label,
   value,
   c,
}: {
   label: string;
   value: string;
   c: MarksheetColorScheme;
}) {
   return (
      <div>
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

export default function ClassicMarksheet({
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
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.classic;

   return (
      <div
         style={{
            width: SHEET_WIDTH,
            height: SHEET_HEIGHT,
            background: c.background,
            fontFamily: c.bodyFont,
            boxSizing: 'border-box',
            padding: '56px 64px',
            display: 'flex',
            flexDirection: 'column',
         }}
      >
         {/* Header */}
         <div
            style={{
               display: 'flex',
               alignItems: 'center',
               gap: 20,
               paddingBottom: 20,
               borderBottom: `2px solid ${c.borderColor}`,
               marginBottom: 32,
            }}
         >
            {logoDataUrl && (
               <img
                  src={logoDataUrl}
                  alt="Logo"
                  style={{ height: 64, width: 64, objectFit: 'contain' }}
               />
            )}
            <div>
               <div
                  style={{
                     fontSize: c.headerFontSize,
                     fontWeight: 700,
                     color: c.primary,
                     fontFamily: c.headerFont,
                     lineHeight: 1.2,
                  }}
               >
                  {headerText}
               </div>
               <div
                  style={{
                     fontSize: c.institutionFontSize,
                     color: c.secondary,
                     fontFamily: c.bodyFont,
                  }}
               >
                  {institutionName}
               </div>
            </div>
         </div>

         {/* Student info grid */}
         <div
            style={{
               display: 'grid',
               gridTemplateColumns: '1fr 1fr',
               rowGap: 24,
               columnGap: 20,
               marginBottom: 40,
            }}
         >
            <InfoField label="Student Name" value={studentName} c={c} />
            <InfoField label="Course" value={courseName} c={c} />
            <InfoField label="Completion Date" value={completionDate} c={c} />
            <InfoField
               label="Overall Grade"
               value={`${studentMarks.overall.grade} (${studentMarks.overall.percentage}%)`}
               c={c}
            />
         </div>

         {/* Marks table */}
         <div
            style={{
               fontSize: c.headerFontSize * 0.62,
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
            variant="bordered"
         />

         {/* Footer */}
         <div
            style={{
               marginTop: 'auto',
               paddingTop: 20,
               borderTop: `2px solid ${c.borderColor}`,
               textAlign: 'center',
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
   );
}
