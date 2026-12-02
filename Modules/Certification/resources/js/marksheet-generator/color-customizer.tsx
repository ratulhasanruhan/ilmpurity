import { cn } from '@/lib/utils';
import { ChevronDown, Palette, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { SCRIPT_FONT_OPTIONS } from '../certificate-generator/utils';
import type { MarksheetColorScheme, MarksheetDesignId } from './types';
import { DEFAULT_COLOR_SCHEMES } from './utils';

// A formal document only offers serif/sans faces — the script/handwriting
// options from the certificate generator would look out of place on a table.
const FONT_OPTIONS = SCRIPT_FONT_OPTIONS.filter(
   (font) => font.group !== 'script',
);

/**
 * Keeps a free-text draft in sync with the committed value without an effect:
 * React's documented "adjusting state when a prop changes" pattern. An effect
 * here would fire an extra render pass on every keystroke elsewhere in the form.
 */
function useDraft<T>(value: T): [T, (next: T) => void, () => void] {
   const [draft, setDraft] = useState(value);
   const [lastValue, setLastValue] = useState(value);

   if (lastValue !== value) {
      setLastValue(value);
      setDraft(value);
   }

   return [draft, setDraft, () => setDraft(value)];
}

function isValidHex(value: string) {
   return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);
}

type ColorRole =
   | 'primary'
   | 'secondary'
   | 'accent'
   | 'background'
   | 'borderColor';

const COLOR_LABELS: Record<ColorRole, string> = {
   primary: 'Headings & Table',
   secondary: 'Body Text',
   accent: 'Table / Info Fill',
   background: 'Background',
   borderColor: 'Borders & Rules',
};

interface ColorRowProps {
   role: ColorRole;
   value: string;
   onChange: (hex: string) => void;
}

function ColorRow({ role, value, onChange }: ColorRowProps) {
   const [draft, setDraft, resetDraft] = useDraft(value);

   function commitDraft(v: string) {
      if (isValidHex(v)) {
         onChange(v);
      } else {
         resetDraft();
      }
   }

   return (
      <div className="flex items-center gap-3">
         <label
            className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-border shadow-sm transition hover:scale-105"
            title={`Pick ${COLOR_LABELS[role]}`}
         >
            <input
               type="color"
               value={isValidHex(value) ? value : '#000000'}
               onChange={(event) => {
                  setDraft(event.target.value);
                  onChange(event.target.value);
               }}
               className="absolute -inset-2 h-14 w-14 cursor-pointer border-0 bg-transparent p-0 opacity-0"
            />
            <span
               className="block h-full w-full rounded-lg"
               style={{ background: isValidHex(value) ? value : '#000' }}
            />
         </label>
         <span className="flex-1 truncate text-sm text-muted-foreground">
            {COLOR_LABELS[role]}
         </span>
         <input
            type="text"
            value={draft}
            maxLength={7}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={() => commitDraft(draft)}
            onKeyDown={(event) => event.key === 'Enter' && commitDraft(draft)}
            className="w-24 rounded-lg border border-border bg-muted px-2.5 py-1.5 text-center font-mono text-xs text-foreground transition focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
            spellCheck={false}
         />
      </div>
   );
}

interface SizeRowProps {
   label: string;
   value: number;
   onChange: (v: number) => void;
}

function SizeRow({ label, value, onChange }: SizeRowProps) {
   const [draft, setDraft, resetDraft] = useDraft(String(value));

   function handleChange(raw: string) {
      setDraft(raw);
      const n = parseInt(raw, 10);

      if (!isNaN(n) && n >= 6 && n <= 60) {
         onChange(n);
      }
   }

   function commitDraft() {
      const n = parseInt(draft, 10);

      if (isNaN(n) || n < 6 || n > 60) {
         resetDraft();
      }
   }

   return (
      <div className="flex items-center gap-3">
         <span className="flex-1 truncate text-sm text-muted-foreground">
            {label}
         </span>
         <div className="flex items-center gap-1.5">
            <input
               type="number"
               min={6}
               max={60}
               value={draft}
               onChange={(event) => handleChange(event.target.value)}
               onBlur={commitDraft}
               onKeyDown={(event) => event.key === 'Enter' && commitDraft()}
               className="w-16 rounded-lg border border-border bg-muted px-2 py-1.5 text-center font-mono text-xs text-foreground transition focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
            />
            <span className="text-xs text-muted-foreground">px</span>
         </div>
      </div>
   );
}

interface FontRowProps {
   label: string;
   value: string;
   onChange: (v: string) => void;
}

function FontRow({ label, value, onChange }: FontRowProps) {
   return (
      <div className="flex flex-col gap-1.5">
         <span className="text-sm text-muted-foreground">{label}</span>
         <div className="grid grid-cols-2 gap-1.5">
            {FONT_OPTIONS.map((font) => {
               const isSelected = value === font.value;

               return (
                  <button
                     key={font.value}
                     type="button"
                     onClick={() => onChange(font.value)}
                     className={cn(
                        'flex items-center justify-center rounded-xl border px-2 py-2 transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                        isSelected
                           ? 'border-primary bg-primary/10 ring-1 ring-primary'
                           : 'border-border bg-card hover:border-foreground/20',
                     )}
                  >
                     <span
                        style={{ fontFamily: font.value, fontSize: 15 }}
                        className={
                           isSelected ? 'text-primary' : 'text-foreground'
                        }
                     >
                        {font.label}
                     </span>
                  </button>
               );
            })}
         </div>
      </div>
   );
}

interface ColorCustomizerProps {
   design: MarksheetDesignId;
   scheme: MarksheetColorScheme;
   onChange: (scheme: MarksheetColorScheme) => void;
   open: boolean;
   onOpenChange: (open: boolean) => void;
}

const ColorCustomizer = ({
   design,
   scheme,
   onChange,
   open,
   onOpenChange,
}: ColorCustomizerProps) => {
   const colorRoles: ColorRole[] = [
      'primary',
      'secondary',
      'accent',
      'background',
      'borderColor',
   ];

   function setColor(role: ColorRole) {
      return (hex: string) => onChange({ ...scheme, [role]: hex });
   }

   function resetDefaults() {
      onChange(DEFAULT_COLOR_SCHEMES[design]);
   }

   const swatchColors = [
      scheme.primary,
      scheme.secondary,
      scheme.accent,
      scheme.background,
      scheme.borderColor,
   ];

   return (
      <div
         id="marksheet-style-customizer"
         className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      >
         <button
            type="button"
            onClick={() => onOpenChange(!open)}
            className="flex w-full cursor-pointer items-center gap-3 px-5 py-4 text-left transition hover:bg-accent"
            aria-expanded={open}
         >
            <Palette className="h-4 w-4 shrink-0 text-muted-foreground" />

            <div className="flex min-w-0 flex-1 items-center gap-3">
               <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                     Customize Style
                  </span>
                  <span className="hidden text-xs text-muted-foreground capitalize sm:inline">
                     {design} design
                  </span>
               </div>
               <span className="ml-auto flex gap-1">
                  {swatchColors.map((color, index) => (
                     <span
                        key={index}
                        className="h-3.5 w-3.5 rounded-full border border-background shadow-sm ring-1 ring-border"
                        style={{ background: color }}
                     />
                  ))}
               </span>
            </div>

            <ChevronDown
               className={cn(
                  'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200',
                  open && 'rotate-180',
               )}
            />
         </button>

         {open && (
            <div className="border-t border-border">
               <div className="flex flex-col gap-6 px-5 py-5">
                  <div className="flex flex-col gap-4">
                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Colors
                     </span>
                     {colorRoles.map((role) => (
                        <ColorRow
                           key={role}
                           role={role}
                           value={scheme[role]}
                           onChange={setColor(role)}
                        />
                     ))}
                  </div>

                  <div className="border-t border-border" />

                  <FontRow
                     label="Header Font"
                     value={scheme.headerFont}
                     onChange={(v) => onChange({ ...scheme, headerFont: v })}
                  />
                  <FontRow
                     label="Body Font"
                     value={scheme.bodyFont}
                     onChange={(v) => onChange({ ...scheme, bodyFont: v })}
                  />

                  <div className="border-t border-border" />

                  <div className="flex flex-col gap-3">
                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Text Sizes
                     </span>
                     <SizeRow
                        label="Header"
                        value={scheme.headerFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, headerFontSize: v })
                        }
                     />
                     <SizeRow
                        label="Institution Name"
                        value={scheme.institutionFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, institutionFontSize: v })
                        }
                     />
                     <SizeRow
                        label="Field Labels"
                        value={scheme.labelFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, labelFontSize: v })
                        }
                     />
                     <SizeRow
                        label="Field Values"
                        value={scheme.valueFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, valueFontSize: v })
                        }
                     />
                     <SizeRow
                        label="Table Header"
                        value={scheme.tableHeaderFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, tableHeaderFontSize: v })
                        }
                     />
                     <SizeRow
                        label="Table Cells"
                        value={scheme.tableCellFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, tableCellFontSize: v })
                        }
                     />
                     <SizeRow
                        label="Footer"
                        value={scheme.footerFontSize}
                        onChange={(v) =>
                           onChange({ ...scheme, footerFontSize: v })
                        }
                     />
                  </div>
               </div>

               <div className="flex items-center border-t border-border px-5 py-3">
                  <button
                     type="button"
                     onClick={resetDefaults}
                     className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-destructive transition hover:bg-destructive/10"
                  >
                     <RotateCcw className="h-3.5 w-3.5" />
                     Reset to default
                  </button>
               </div>
            </div>
         )}
      </div>
   );
};

export default ColorCustomizer;
