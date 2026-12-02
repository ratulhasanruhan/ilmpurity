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
               textTransform: 'uppercase',
               letterSpacing: '0.06em',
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

export default function AcademicMarksheet({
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
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.academic;

   return (
      <div
         style={{
            width: SHEET_WIDTH,
            height: SHEET_HEIGHT,
            background: c.background,
            fontFamily: c.bodyFont,
            boxSizing: 'border-box',
            border: `1px solid ${c.borderColor}`,
            padding: '52px 60px',
            display: 'flex',
            flexDirection: 'column',
         }}
      >
         {/* Letterhead */}
         <div style={{ textAlign: 'center', marginBottom: 18 }}>
            {logoDataUrl && (
               <img
                  src={logoDataUrl}
                  alt="Logo"
                  style={{
                     height: 56,
                     width: 56,
                     objectFit: 'contain',
                     margin: '0 auto 10px',
                  }}
               />
            )}
            <div
               style={{
                  fontSize: c.headerFontSize,
                  fontWeight: 700,
                  color: c.primary,
                  fontFamily: c.headerFont,
                  letterSpacing: '0.03em',
               }}
            >
               {institutionName}
            </div>
            <div
               style={{
                  fontSize: c.institutionFontSize,
                  color: c.secondary,
                  fontFamily: "'Lato', sans-serif",
                  textTransform: 'uppercase',
                  letterSpacing: '0.18em',
                  marginTop: 4,
               }}
            >
               {headerText}
            </div>
         </div>

         {/* Double rule */}
         <div
            style={{ borderTop: `2px solid ${c.borderColor}`, marginBottom: 3 }}
         />
         <div
            style={{
               borderTop: `1px solid ${c.borderColor}`,
               marginBottom: 32,
            }}
         />

         {/* Student info — bordered box */}
         <div
            style={{
               border: `1px solid ${c.borderColor}`,
               borderRadius: 4,
               background: c.accent,
               padding: '20px 24px',
               display: 'grid',
               gridTemplateColumns: '1fr 1fr',
               rowGap: 20,
               columnGap: 20,
               marginBottom: 36,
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
               fontSize: c.headerFontSize * 0.6,
               fontWeight: 700,
               color: c.primary,
               fontFamily: c.headerFont,
               marginBottom: 12,
               textTransform: 'uppercase',
               letterSpacing: '0.05em',
            }}
         >
            Record of Marks
         </div>
         <MarksTable
            studentMarks={studentMarks}
            colorScheme={c}
            variant="bordered"
         />

         {/* Footer */}
         <div style={{ marginTop: 'auto', paddingTop: 20 }}>
            <div
               style={{
                  borderTop: `1px solid ${c.borderColor}`,
                  marginBottom: 3,
               }}
            />
            <div
               style={{
                  borderTop: `2px solid ${c.borderColor}`,
                  marginBottom: 16,
               }}
            />
            <div
               style={{
                  fontSize: c.footerFontSize,
                  color: c.secondary,
                  fontFamily: c.bodyFont,
                  fontStyle: 'italic',
                  textAlign: 'center',
               }}
            >
               {footerText}
            </div>
         </div>
      </div>
   );
}
