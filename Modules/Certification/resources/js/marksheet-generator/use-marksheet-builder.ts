import { useState } from 'react';
import { defaultTemplateData } from './merge';
import { TEMPLATE_DATA_VERSION } from './types';
import type {
   MarksheetColorScheme,
   MarksheetContent,
   MarksheetDesignId,
   MarksheetTemplateData,
} from './types';
import { DEFAULT_COLOR_SCHEMES } from './utils';

/**
 * Colour schemes are kept per design, so switching designs to compare them
 * does not discard the customisations made to the one you were on. Only the
 * active design's entry is persisted.
 */
type PerDesign<T> = Record<MarksheetDesignId, T>;

function schemesFor(active: MarksheetDesignId, scheme?: MarksheetColorScheme) {
   return {
      classic: { ...DEFAULT_COLOR_SCHEMES.classic },
      academic: { ...DEFAULT_COLOR_SCHEMES.academic },
      elegant: { ...DEFAULT_COLOR_SCHEMES.elegant },
      modern: { ...DEFAULT_COLOR_SCHEMES.modern },
      [active]: { ...DEFAULT_COLOR_SCHEMES[active], ...(scheme ?? {}) },
   } as PerDesign<MarksheetColorScheme>;
}

export function useMarksheetBuilder(saved?: MarksheetTemplateData) {
   const initial = saved ?? defaultTemplateData();

   const [design, setDesign] = useState<MarksheetDesignId>(initial.design);
   const [content, setContent] = useState<MarksheetContent>({
      ...defaultTemplateData().content,
      ...initial.content,
   });
   const [colorSchemes, setColorSchemes] = useState<
      PerDesign<MarksheetColorScheme>
   >(() => schemesFor(initial.design, initial.colorScheme));

   const setSchemeForDesign = (scheme: MarksheetColorScheme) =>
      setColorSchemes((current) => ({ ...current, [design]: scheme }));

   /** The payload persisted to `marksheet_templates.template_data`. */
   const templateData: MarksheetTemplateData = {
      version: TEMPLATE_DATA_VERSION,
      design,
      colorScheme: colorSchemes[design],
      content,
   };

   return {
      design,
      setDesign,
      content,
      setContent,
      colorSchemes,
      setSchemeForDesign,
      templateData,
   };
}
