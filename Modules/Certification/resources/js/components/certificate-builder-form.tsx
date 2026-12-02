import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { store, update } from '@/routes/certificate/templates';
import { Form } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { useState } from 'react';
import CertificateFields from '../certificate-generator/certificate-fields';
import CertificatePreview from '../certificate-generator/certificate-preview';
import ColorCustomizer from '../certificate-generator/color-customizer';
import { certificateForPreview } from '../certificate-generator/merge';
import TemplateSelector from '../certificate-generator/template-selector';
import { useCertificateBuilder } from '../certificate-generator/use-certificate-builder';

const STEP_HEADING = 'mb-3 text-base font-semibold text-foreground';

const CertificateBuilderForm = ({
   template,
}: {
   template?: CertificateTemplate;
}) => {
   const [type, setType] = useState<string>(template?.type || 'course');
   const [name, setName] = useState<string>(
      template?.name || 'My Certificate Template',
   );
   const [logoPreview, setLogoPreview] = useState<string>(
      template?.logo_path || '',
   );
   const [removeLogo, setRemoveLogo] = useState(false);
   const [customizerOpen, setCustomizerOpen] = useState(false);

   const {
      categoryId,
      setCategoryId,
      category,
      design,
      setDesign,
      content,
      setContentFromCertificate,
      colorSchemes,
      setSchemeForDesign,
      templateLabels,
      setLabelsForDesign,
      templateData,
   } = useCertificateBuilder(template?.template_data);

   const formDefinition = template
      ? update.form({ id: template.id })
      : store.form();

   const previewData = certificateForPreview(content, logoPreview);

   const handleOpenCustomizer = () => {
      setCustomizerOpen(true);
      // Let the card expand before scrolling it into view
      setTimeout(() => {
         document
            .getElementById('style-customizer')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
   };

   const scrollToPreview = () =>
      document
         .getElementById('certificate-preview')
         ?.scrollIntoView({ behavior: 'smooth', block: 'start' });

   const handleLogoChange = (file: File | null, previewUrl: string) => {
      if (logoPreview.startsWith('blob:')) {
         URL.revokeObjectURL(logoPreview);
      }

      setLogoPreview(previewUrl);
      // Removing clears the stored logo server-side; picking a new one replaces it
      setRemoveLogo(file === null && previewUrl === '');
   };

   return (
      <Form
         {...formDefinition}
         transform={(formData) => ({
            ...formData,
            type,
            name,
            remove_logo: removeLogo ? 1 : 0,
            logo_media_url:
               logoPreview && !logoPreview.startsWith('blob:') && !formData.logo
                  ? logoPreview
                  : '',
            // Serialised rather than nested: with a file input present Inertia
            // submits FormData, which would coerce every font size to a string.
            template_data: JSON.stringify(templateData),
         })}
         options={{ preserveScroll: true }}
         className="space-y-8"
      >
         {({ processing, errors }) => (
            <>
               <Card className="py-6">
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                     <div className="space-y-2">
                        <Label htmlFor="name">Template Name</Label>
                        <Input
                           id="name"
                           value={name}
                           onChange={(event) => setName(event.target.value)}
                           placeholder="e.g. Modern Blue Certificate"
                        />
                        <InputError message={errors.name as string} />
                     </div>

                     <div className="space-y-2">
                        <Label htmlFor="type">Template Type</Label>
                        <Select value={type} onValueChange={setType}>
                           <SelectTrigger id="type" className="w-full">
                              <SelectValue placeholder="Select template type" />
                           </SelectTrigger>
                           <SelectContent>
                              <SelectItem value="course">Course</SelectItem>
                              <SelectItem value="exam">Exam</SelectItem>
                           </SelectContent>
                        </Select>
                        <InputError message={errors.type as string} />
                     </div>
                  </CardContent>
               </Card>

               {/* Step 1 — certificate type */}
               {/* <div>
                  <h2 className={STEP_HEADING}>1. Choose a certificate type</h2>
                  <CategorySelector
                     selected={categoryId}
                     onSelect={setCategoryId}
                  />
               </div> */}

               {/* Step 2 — design */}
               <div>
                  <h2 className={STEP_HEADING}>Choose a template</h2>
                  <TemplateSelector
                     selected={design}
                     onSelect={setDesign}
                     content={content}
                     colorSchemes={colorSchemes}
                     templateLabels={templateLabels}
                     onOpenCustomizer={handleOpenCustomizer}
                     onScrollToPreview={scrollToPreview}
                  />
               </div>

               {/* Step 3 — content */}
               <div>
                  <h2 className={STEP_HEADING}>Fill in the details</h2>

                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
                     <div className="flex flex-col gap-4">
                        <ColorCustomizer
                           template={design}
                           scheme={colorSchemes[design]}
                           onChange={setSchemeForDesign}
                           open={customizerOpen}
                           onOpenChange={setCustomizerOpen}
                        />

                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                           <CertificateFields
                              data={previewData}
                              category={category}
                              template={design}
                              templateLabels={templateLabels[design]}
                              logoUrl={logoPreview}
                              onLabelsChange={setLabelsForDesign}
                              onChange={setContentFromCertificate}
                              onLogoChange={handleLogoChange}
                           />
                           <InputError
                              className="mt-2"
                              message={errors.logo as string}
                           />
                        </div>
                     </div>

                     <div
                        id="certificate-preview"
                        className="flex flex-col gap-4 self-start lg:sticky lg:top-6"
                     >
                        <span className="text-sm font-medium text-muted-foreground">
                           Live preview
                        </span>

                        <CertificatePreview
                           template={design}
                           data={previewData}
                           colorScheme={colorSchemes[design]}
                           templateLabels={templateLabels[design]}
                        />

                        <p className="text-center text-xs text-muted-foreground">
                           Locked fields show sample values — each student gets
                           their own name, course and completion date.
                        </p>

                        <Button
                           type="submit"
                           disabled={processing}
                           className="w-full"
                        >
                           <Save className="mr-2 h-4 w-4" />
                           {processing
                              ? 'Saving...'
                              : template
                                ? 'Update Template'
                                : 'Create Template'}
                        </Button>
                     </div>
                  </div>
               </div>

               <InputError message={errors.template_data as string} />
            </>
         )}
      </Form>
   );
};

export default CertificateBuilderForm;
