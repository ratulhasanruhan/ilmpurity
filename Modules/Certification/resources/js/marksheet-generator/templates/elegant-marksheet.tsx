import { OrnamentDivider } from '../../certificate-generator/decor-elements/ornament-divider';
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
      <div style={{ textAlign: 'center' }}>
         <div
            style={{
               fontSize: c.labelFontSize,
               color: c.secondary,
               fontFamily: "'Lato', sans-serif",
               textTransform: 'uppercase',
               letterSpacing: '0.08em',
               opacity: 0.75,
            }}
         >
            {label}
         </div>
         <div
            style={{
               fontSize: c.valueFontSize,
               fontWeight: 600,
               color: c.primary,
               fontFamily: c.bodyFont,
               fontStyle: 'italic',
            }}
         >
            {value}
         </div>
      </div>
   );
}

export default function ElegantMarksheet({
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
   const c = colorScheme ?? DEFAULT_COLOR_SCHEMES.elegant;

   return (
      <div
         style={{
            width: SHEET_WIDTH,
            height: SHEET_HEIGHT,
            background: c.background,
            fontFamily: c.bodyFont,
            boxSizing: 'border-box',
            border: `1px solid ${c.borderColor}`,
            padding: '56px 64px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
         }}
      >
         {/* Header */}
         {logoDataUrl && (
            <img
               src={logoDataUrl}
               alt="Logo"
               style={{
                  height: 56,
                  width: 56,
                  objectFit: 'contain',
                  marginBottom: 12,
               }}
            />
         )}
         <div
            style={{
               fontSize: c.headerFontSize * 0.5,
               letterSpacing: '0.28em',
               textTransform: 'uppercase',
               color: c.primary,
               fontFamily: "'Lato', sans-serif",
               opacity: 0.8,
               marginBottom: 8,
            }}
         >
            {headerText}
         </div>
         <div
            style={{
               fontSize: c.headerFontSize,
               fontWeight: 600,
               fontStyle: 'italic',
               color: c.primary,
               fontFamily: c.headerFont,
               marginBottom: 6,
            }}
         >
            {institutionName}
         </div>

         <OrnamentDivider
            color={c.primary}
            width={220}
            height={44}
            style={{ marginBottom: 32 }}
         />

         {/* Student info grid */}
         <div
            style={{
               display: 'grid',
               gridTemplateColumns: '1fr 1fr',
               rowGap: 26,
               columnGap: 40,
               width: '100%',
               marginBottom: 32,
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

         <OrnamentDivider
            color={c.primary}
            width={160}
            height={36}
            style={{ marginBottom: 28 }}
         />

         {/* Marks table */}
         <div style={{ width: '100%' }}>
            <MarksTable
               studentMarks={studentMarks}
               colorScheme={c}
               variant="refined"
            />
         </div>

         {/* Footer */}
         <div style={{ marginTop: 'auto', textAlign: 'center' }}>
            <OrnamentDivider
               color={c.primary}
               width={140}
               height={30}
               style={{ marginBottom: 12 }}
            />
            <div
               style={{
                  fontSize: c.footerFontSize,
                  color: c.secondary,
                  fontFamily: c.bodyFont,
                  fontStyle: 'italic',
               }}
            >
               {footerText}
            </div>
         </div>
      </div>
   );
}
