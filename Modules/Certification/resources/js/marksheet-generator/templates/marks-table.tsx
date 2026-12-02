import type { MarksheetColorScheme } from '../types';

interface MarksTableProps {
   studentMarks: StudentMarks;
   colorScheme: MarksheetColorScheme;
   /**
    * `bordered` — full grid lines, tinted header (Classic, Academic)
    * `clean` — header fill only, hairline row dividers (Modern)
    * `refined` — no fills, thin rules only, letter-spaced header (Elegant)
    */
   variant: 'bordered' | 'clean' | 'refined';
}

/**
 * The marks table is identical in content across every design — Assignment
 * and Quiz rows from `StudentMarks` — so only its chrome varies per design.
 */
export function MarksTable({
   studentMarks,
   colorScheme: c,
   variant,
}: MarksTableProps) {
   const rows = [
      {
         label: 'Assignment',
         obtained: studentMarks.assignment.obtained,
         total: studentMarks.assignment.total,
      },
      {
         label: 'Quiz',
         obtained: studentMarks.quiz.obtained,
         total: studentMarks.quiz.total,
      },
   ];

   const cellPadding = variant === 'refined' ? '10px 4px' : '10px 14px';
   const border = variant === 'clean' ? 'none' : `1px solid ${c.borderColor}`;
   const headerBg =
      variant === 'bordered'
         ? c.accent
         : variant === 'clean'
           ? c.primary
           : 'transparent';
   const headerColor = variant === 'clean' ? '#ffffff' : c.primary;

   return (
      <table
         style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontFamily: c.bodyFont,
            border:
               variant === 'bordered'
                  ? `1px solid ${c.borderColor}`
                  : undefined,
            borderRadius: variant === 'bordered' ? 6 : 0,
            overflow: 'hidden',
         }}
      >
         <thead>
            <tr style={{ background: headerBg }}>
               <th
                  style={{
                     textAlign: 'left',
                     padding: cellPadding,
                     fontSize: c.tableHeaderFontSize,
                     fontWeight: 700,
                     color: headerColor,
                     letterSpacing: variant === 'refined' ? '0.1em' : undefined,
                     textTransform:
                        variant === 'refined' ? 'uppercase' : undefined,
                     borderBottom: border,
                  }}
               >
                  Exam Type
               </th>
               <th
                  style={{
                     textAlign: 'right',
                     padding: cellPadding,
                     fontSize: c.tableHeaderFontSize,
                     fontWeight: 700,
                     color: headerColor,
                     letterSpacing: variant === 'refined' ? '0.1em' : undefined,
                     textTransform:
                        variant === 'refined' ? 'uppercase' : undefined,
                     borderBottom: border,
                  }}
               >
                  Total Marks
               </th>
            </tr>
         </thead>
         <tbody>
            {rows.map((row, index) => (
               <tr
                  key={row.label}
                  style={{
                     background:
                        variant === 'clean' && index % 2 === 1
                           ? `${c.accent}80`
                           : undefined,
                  }}
               >
                  <td
                     style={{
                        padding: cellPadding,
                        fontSize: c.tableCellFontSize,
                        color: c.secondary,
                        borderBottom:
                           index === rows.length - 1 ? undefined : border,
                     }}
                  >
                     {row.label}
                  </td>
                  <td
                     style={{
                        padding: cellPadding,
                        fontSize: c.tableCellFontSize,
                        fontWeight: 600,
                        color: c.primary,
                        textAlign: 'right',
                        borderBottom:
                           index === rows.length - 1 ? undefined : border,
                     }}
                  >
                     {row.obtained}/{row.total}
                  </td>
               </tr>
            ))}
         </tbody>
      </table>
   );
}
