import { useState } from 'react';
import { getCategoryById, getCategoryOrDefault } from './data/categories';
import { contentFrom, defaultTemplateData } from './merge';
import { TEMPLATE_DATA_VERSION } from './types';
import type {
   CategoryId,
   CertificateContent,
   CertificateData,
   CertificateTemplateData,
   ColorScheme,
   TemplateId,
   TemplateLabels,
} from './types';
import { DEFAULT_COLOR_SCHEMES, DEFAULT_TEMPLATE_LABELS } from './utils';

/**
 * Colour schemes and signature labels are kept per design, so switching
 * between designs to compare them does not discard the customisations made to
 * the one you were on. Only the active design's entry is persisted.
 */
type PerTemplate<T> = Record<TemplateId, T>;

function schemesFor(active: TemplateId, scheme?: ColorScheme) {
   return {
      classic: { ...DEFAULT_COLOR_SCHEMES.classic },
      academic: { ...DEFAULT_COLOR_SCHEMES.academic },
      elegant: { ...DEFAULT_COLOR_SCHEMES.elegant },
      modern: { ...DEFAULT_COLOR_SCHEMES.modern },
      [active]: { ...DEFAULT_COLOR_SCHEMES[active], ...(scheme ?? {}) },
   } as PerTemplate<ColorScheme>;
}

function labelsFor(active: TemplateId, labels?: TemplateLabels) {
   return {
      classic: { ...DEFAULT_TEMPLATE_LABELS.classic },
      academic: { ...DEFAULT_TEMPLATE_LABELS.academic },
      elegant: { ...DEFAULT_TEMPLATE_LABELS.elegant },
      modern: { ...DEFAULT_TEMPLATE_LABELS.modern },
      [active]: { ...DEFAULT_TEMPLATE_LABELS[active], ...(labels ?? {}) },
   } as PerTemplate<TemplateLabels>;
}

export function useCertificateBuilder(saved?: CertificateTemplateData) {
   const initial = saved ?? defaultTemplateData();

   const [categoryId, setCategoryIdRaw] = useState<CategoryId>(
      getCategoryOrDefault(initial.category).id,
   );
   const [design, setDesign] = useState<TemplateId>(initial.design);
   const [content, setContent] = useState<CertificateContent>({
      ...defaultTemplateData().content,
      ...initial.content,
   });
   const [colorSchemes, setColorSchemes] = useState<PerTemplate<ColorScheme>>(
      () => schemesFor(initial.design, initial.colorScheme),
   );
   const [templateLabels, setTemplateLabels] = useState<
      PerTemplate<TemplateLabels>
   >(() => labelsFor(initial.design, initial.labels));

   /**
    * Switching category re-fills the certificate title, but only when the
    * author has not typed one of their own.
    */
   const setCategoryId = (nextId: CategoryId) => {
      const previous = getCategoryById(categoryId);
      const next = getCategoryById(nextId);

      if (!next) {
         return;
      }

      setCategoryIdRaw(nextId);
      setContent((current) => {
         const titleIsDefault =
            !current.certificateTitle ||
            current.certificateTitle === previous?.defaultTitle;

         return {
            ...current,
            certificateTitle: titleIsDefault
               ? next.defaultTitle
               : current.certificateTitle,
         };
      });
   };

   /** Accepts a full `CertificateData` and keeps only the authored half. */
   const setContentFromCertificate = (data: CertificateData) =>
      setContent(contentFrom(data));

   const setSchemeForDesign = (scheme: ColorScheme) =>
      setColorSchemes((current) => ({ ...current, [design]: scheme }));

   const setLabelsForDesign = (labels: TemplateLabels) =>
      setTemplateLabels((current) => ({ ...current, [design]: labels }));

   /** The payload persisted to `certificate_templates.template_data`. */
   const templateData: CertificateTemplateData = {
      version: TEMPLATE_DATA_VERSION,
      category: categoryId,
      design,
      colorScheme: colorSchemes[design],
      labels: templateLabels[design],
      content,
   };

   return {
      categoryId,
      setCategoryId,
      category: getCategoryOrDefault(categoryId),
      design,
      setDesign,
      content,
      setContentFromCertificate,
      colorSchemes,
      setSchemeForDesign,
      templateLabels,
      setLabelsForDesign,
      templateData,
   };
}
