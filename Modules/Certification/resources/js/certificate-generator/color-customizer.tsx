import { cn } from '@/lib/utils';
import { ChevronDown, Palette, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { TemplateId, ColorScheme } from './types';
import {
   DEFAULT_COLOR_SCHEMES,
   COLOR_SCHEME_LABELS,
   BACKGROUND_PATTERNS,
   BORDER_DECORS,
   SCRIPT_FONT_OPTIONS,
} from './utils';
import type { DecoOption } from './utils';

// ─── Color picker row ─────────────────────────────────────────────────────

type ColorRole =
   | 'borderColorPrimary'
   | 'borderColorSecondary'
   | 'borderColorAccent'
   | 'primary'
   | 'accent'
   | 'background'
   | 'text';

function isValidHex(v: string) {
   return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v);
}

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

interface ColorRowProps {
   role: ColorRole;
   label: string;
   value: string;
   onChange: (hex: string) => void;
}

function ColorRow({ role, label, value, onChange }: ColorRowProps) {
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
            title={`Pick ${label}`}
         >
            <input
               type="color"
               value={isValidHex(value) ? value : '#000000'}
               onChange={(e) => {
                  setDraft(e.target.value);
                  onChange(e.target.value);
               }}
               className="absolute -inset-2 h-14 w-14 cursor-pointer border-0 bg-transparent p-0 opacity-0"
            />
            <span
               className="block h-full w-full rounded-lg"
               style={{ background: isValidHex(value) ? value : '#000' }}
            />
         </label>
         <span className="flex-1 truncate text-sm text-muted-foreground">
            {label}
         </span>
         <input
            type="text"
            value={draft}
            maxLength={7}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => commitDraft(draft)}
            onKeyDown={(e) => e.key === 'Enter' && commitDraft(draft)}
            className="w-24 rounded-lg border border-border bg-muted px-2.5 py-1.5 text-center font-mono text-xs text-foreground transition focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
            spellCheck={false}
         />
      </div>
   );
}

// ─── Standalone size input row ────────────────────────────────────────────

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

      if (!isNaN(n) && n >= 6 && n <= 120) {
         onChange(n);
      }
   }

   function commitDraft() {
      const n = parseInt(draft, 10);

      if (isNaN(n) || n < 6 || n > 120) {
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
               max={120}
               value={draft}
               onChange={(e) => handleChange(e.target.value)}
               onBlur={commitDraft}
               onKeyDown={(e) => e.key === 'Enter' && commitDraft()}
               className="w-16 rounded-lg border border-border bg-muted px-2 py-1.5 text-center font-mono text-xs text-foreground transition focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
            />
            <span className="text-xs text-muted-foreground">px</span>
         </div>
      </div>
   );
}

// ─── Decoration selector (pattern / border) ───────────────────────────────

interface DecoSelectorProps {
   options: DecoOption[];
   value: string;
   previewStyle: 'pattern' | 'border';
   onChange: (id: string) => void;
}

function DecoSelector({
   options,
   value,
   previewStyle,
   onChange,
}: DecoSelectorProps) {
   return (
      <div className="flex flex-wrap gap-2">
         {options.map((opt) => {
            const isSelected = value === opt.id;

            return (
               <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChange(opt.id)}
                  title={opt.label}
                  className={cn(
                     'flex flex-col items-center gap-1 overflow-hidden rounded-lg border transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                     isSelected
                        ? 'border-primary ring-1 ring-primary'
                        : 'border-border hover:border-foreground/20',
                  )}
               >
                  <div
                     className="h-10 w-16 shrink-0"
                     style={
                        opt.src
                           ? {
                                backgroundImage: `url(${opt.src})`,
                                backgroundSize:
                                   previewStyle === 'pattern'
                                      ? 'cover'
                                      : 'contain',
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'center',
                                backgroundColor: '#f9f9f9',
                             }
                           : {
                                background:
                                   'repeating-conic-gradient(#e5e7eb 0% 25%, #fff 0% 50%) 0 0 / 10px 10px',
                             }
                     }
                  />
                  <span
                     className={cn(
                        'px-1.5 pb-1 text-xs font-medium',
                        isSelected ? 'text-primary' : 'text-muted-foreground',
                     )}
                  >
                     {opt.label}
                  </span>
               </button>
            );
         })}
      </div>
   );
}

// ─── Font picker ──────────────────────────────────────────────────────────

interface FontPickerProps {
   title: string;
   hint: string;
   value: string;
   onChange: (v: string) => void;
   size: number;
   onSizeChange: (v: number) => void;
}

function FontPicker({
   title,
   hint,
   value,
   onChange,
   size,
   onSizeChange,
}: FontPickerProps) {
   const [draft, setDraft, resetDraft] = useDraft(String(size));

   function handleSizeChange(raw: string) {
      setDraft(raw);
      const n = parseInt(raw, 10);

      if (!isNaN(n) && n >= 6 && n <= 120) {
         onSizeChange(n);
      }
   }

   function commitSize(raw: string) {
      const n = parseInt(raw, 10);

      if (isNaN(n) || n < 6 || n > 120) {
         resetDraft();
      }
   }

   const groups = [
      { key: 'script', label: 'Script' },
      { key: 'serif', label: 'Serif' },
      { key: 'sans', label: 'Sans' },
   ] as const;

   return (
      <div className="flex flex-col gap-3">
         {/* Header row: title + size input side-by-side */}
         <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
               <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  {title}
               </span>
               <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
               <span className="text-xs text-muted-foreground">Size</span>
               <input
                  type="number"
                  min={6}
                  max={120}
                  value={draft}
                  onChange={(e) => handleSizeChange(e.target.value)}
                  onBlur={() => commitSize(draft)}
                  onKeyDown={(e) => e.key === 'Enter' && commitSize(draft)}
                  className="w-16 rounded-lg border border-border bg-muted px-2 py-1.5 text-center font-mono text-xs text-foreground transition focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none"
               />
               <span className="text-xs text-muted-foreground">px</span>
            </div>
         </div>

         {groups.map(({ key, label }) => {
            const opts = SCRIPT_FONT_OPTIONS.filter((f) => f.group === key);

            return (
               <div key={key} className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
                     {label}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                     {opts.map((font) => {
                        const isSelected = value === font.value;

                        return (
                           <button
                              key={font.value}
                              type="button"
                              onClick={() => onChange(font.value)}
                              className={cn(
                                 'flex flex-col items-center gap-0.5 rounded-xl border px-2 py-2 transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                                 isSelected
                                    ? 'border-primary bg-primary/10 ring-1 ring-primary'
                                    : 'border-border bg-card hover:border-foreground/20',
                              )}
                           >
                              <span
                                 style={{
                                    fontFamily: font.value,
                                    fontSize: 16,
                                    lineHeight: 1.3,
                                 }}
                                 className={
                                    isSelected
                                       ? 'text-primary'
                                       : 'text-foreground'
                                 }
                              >
                                 {font.label}
                              </span>
                              <span
                                 className={cn(
                                    'text-[9px] tracking-wide',
                                    isSelected
                                       ? 'text-primary/70'
                                       : 'text-muted-foreground',
                                 )}
                              >
                                 {font.label}
                              </span>
                           </button>
                        );
                     })}
                  </div>
               </div>
            );
         })}
      </div>
   );
}

// ─── Inline accordion card ────────────────────────────────────────────────

interface ColorCustomizerProps {
   template: TemplateId;
   scheme: ColorScheme;
   onChange: (scheme: ColorScheme) => void;
   open: boolean;
   onOpenChange: (open: boolean) => void;
}

const ColorCustomizer = ({
   template,
   scheme,
   onChange,
   open,
   onOpenChange,
}: ColorCustomizerProps) => {
   const labels = COLOR_SCHEME_LABELS[template];
   const colorRoles: ColorRole[] = [
      'borderColorPrimary',
      'borderColorSecondary',
      'borderColorAccent',
      'primary',
      'accent',
      'background',
      'text',
   ];

   function setColor(role: ColorRole) {
      return (hex: string) => onChange({ ...scheme, [role]: hex });
   }

   function resetDefaults() {
      onChange(DEFAULT_COLOR_SCHEMES[template]);
   }

   const swatchColors = [
      scheme.borderColorPrimary,
      scheme.borderColorSecondary,
      scheme.borderColorAccent,
      scheme.primary,
      scheme.accent,
      scheme.background,
      scheme.text,
   ];

   return (
      <div
         id="style-customizer"
         className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      >
         {/* Accordion header / trigger */}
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
                     {template} template
                  </span>
               </div>
               {/* Live color swatches */}
               <span className="ml-auto flex gap-1">
                  {swatchColors.map((color, i) => (
                     <span
                        key={i}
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

         {/* Accordion body */}
         {open && (
            <div className="border-t border-border">
               <div className="flex flex-col gap-6 px-5 py-5">
                  {/* Colors */}
                  <div className="flex flex-col gap-4">
                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Colors
                     </span>
                     {colorRoles.map((role) => (
                        <ColorRow
                           key={role}
                           role={role}
                           label={labels[role]}
                           value={scheme[role]}
                           onChange={setColor(role)}
                        />
                     ))}
                  </div>

                  <div className="border-t border-border" />

                  {/* Background pattern */}
                  <div className="flex flex-col gap-3">
                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Background Pattern
                     </span>
                     <DecoSelector
                        options={BACKGROUND_PATTERNS}
                        value={scheme.backgroundPattern}
                        previewStyle="pattern"
                        onChange={(id) =>
                           onChange({ ...scheme, backgroundPattern: id })
                        }
                     />
                  </div>

                  {/* Border decoration */}
                  <div className="flex flex-col gap-3">
                     <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Border Decoration
                     </span>
                     <DecoSelector
                        options={BORDER_DECORS}
                        value={scheme.borderDecor}
                        previewStyle="border"
                        onChange={(id) =>
                           onChange({ ...scheme, borderDecor: id })
                        }
                     />
                  </div>

                  <div className="border-t border-border" />

                  {/* Intro body font — "Awarded to / Presented to" line */}
                  <FontPicker
                     title="Intro Line Font"
                     hint={`Font for the "Awarded to" / "Presented to" line above the name.`}
                     value={scheme.bodyFont}
                     onChange={(v) => onChange({ ...scheme, bodyFont: v })}
                     size={scheme.bodyFontSize}
                     onSizeChange={(v) =>
                        onChange({ ...scheme, bodyFontSize: v })
                     }
                  />

                  <div className="border-t border-border" />

                  {/* Recipient name font */}
                  <FontPicker
                     title="Recipient Name Font"
                     hint="Font used for the large recipient name."
                     value={scheme.nameFont}
                     onChange={(v) => onChange({ ...scheme, nameFont: v })}
                     size={scheme.nameFontSize}
                     onSizeChange={(v) =>
                        onChange({ ...scheme, nameFontSize: v })
                     }
                  />

                  <div className="border-t border-border" />

                  {/* Subtitle font */}
                  <FontPicker
                     title="Subtitle Font"
                     hint="Font used for the phrase line below the name."
                     value={scheme.subtitleFont}
                     onChange={(v) => onChange({ ...scheme, subtitleFont: v })}
                     size={scheme.subtitleFontSize}
                     onSizeChange={(v) =>
                        onChange({ ...scheme, subtitleFontSize: v })
                     }
                  />

                  <div className="border-t border-border" />

                  {/* Signature font */}
                  <FontPicker
                     title="Signature Font"
                     hint="Font used for names in the footer signature area."
                     value={scheme.scriptFont}
                     onChange={(v) => onChange({ ...scheme, scriptFont: v })}
                     size={scheme.scriptFontSize}
                     onSizeChange={(v) =>
                        onChange({ ...scheme, scriptFontSize: v })
                     }
                  />

                  <div className="border-t border-border" />

                  {/* Text sizes — elements that use the template base font */}
                  <div className="flex flex-col gap-3">
                     <div>
                        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                           Text Sizes
                        </span>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                           Size for remaining text elements using the template
                           base font.
                        </p>
                     </div>
                     <div className="flex flex-col gap-3">
                        <SizeRow
                           label="Certificate Title"
                           value={scheme.titleFontSize}
                           onChange={(v) =>
                              onChange({ ...scheme, titleFontSize: v })
                           }
                        />
                        <SizeRow
                           label="Course / Degree Name"
                           value={scheme.courseFontSize}
                           onChange={(v) =>
                              onChange({ ...scheme, courseFontSize: v })
                           }
                        />
                        <SizeRow
                           label="Score / Grade Info"
                           value={scheme.extraInfoFontSize}
                           onChange={(v) =>
                              onChange({ ...scheme, extraInfoFontSize: v })
                           }
                        />
                        <SizeRow
                           label="Footer Labels"
                           value={scheme.labelFontSize}
                           onChange={(v) =>
                              onChange({ ...scheme, labelFontSize: v })
                           }
                        />
                        {template === 'academic' && (
                           <SizeRow
                              label="Organization Header"
                              value={scheme.organizationFontSize}
                              onChange={(v) =>
                                 onChange({
                                    ...scheme,
                                    organizationFontSize: v,
                                 })
                              }
                           />
                        )}
                     </div>
                  </div>
               </div>

               {/* Footer */}
               <div className="flex items-center border-t border-border px-5 py-3">
                  <button
                     type="button"
                     onClick={resetDefaults}
                     className="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-destructive transition hover:bg-destructive/10 hover:text-destructive"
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
