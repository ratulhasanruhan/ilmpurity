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
import { store, update } from '@/routes/marksheet/templates';
import { Form } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { useState } from 'react';
import ColorCustomizer from '../marksheet-generator/color-customizer';
import DesignSelector from '../marksheet-generator/design-selector';
import MarksheetFields from '../marksheet-generator/marksheet-fields';
import MarksheetPreview from '../marksheet-generator/marksheet-preview';
import { marksheetForPreview } from '../marksheet-generator/merge';
import { useMarksheetBuilder } from '../marksheet-generator/use-marksheet-builder';

const STEP_HEADING = 'mb-3 text-base font-semibold text-foreground';

const MarksheetBuilderForm = ({
   template,
}: {
   template?: MarksheetTemplate | null;
}) => {
   const [type, setType] = useState<string>(template?.type || 'course');
   const [name, setName] = useState<string>(
      template?.name || 'My Marksheet Template',
   );
   const [logoPreview, setLogoPreview] = useState<string>(
      template?.logo_path || '',
   );
   const [removeLogo, setRemoveLogo] = useState(false);
   const [customizerOpen, setCustomizerOpen] = useState(false);

   const {
      design,
      setDesign,
      content,
      setContent,
      colorSchemes,
      setSchemeForDesign,
      templateData,
   } = useMarksheetBuilder(template?.template_data);

   const formDefinition = template
      ? update.form({ id: template.id })
      : store.form();

   const previewData = marksheetForPreview(content, logoPreview);

   const handleOpenCustomizer = () => {
      setCustomizerOpen(true);
      setTimeout(() => {
         document
            .getElementById('marksheet-style-customizer')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
   };

   const scrollToPreview = () =>
      document
         .getElementById('marksheet-preview')
         ?.scrollIntoView({ behavior: 'smooth', block: 'start' });

   const handleLogoChange = (file: File | null, previewUrl: string) => {
      if (logoPreview.startsWith('blob:')) {
         URL.revokeObjectURL(logoPreview);
      }

      setLogoPreview(previewUrl);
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
                           placeholder="e.g. Modern Blue Marksheet"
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

               {/* Step 1 — design */}
               <div>
                  <h2 className={STEP_HEADING}>Choose a design</h2>
                  <DesignSelector
                     selected={design}
                     onSelect={setDesign}
                     content={content}
                     colorSchemes={colorSchemes}
                     onOpenCustomizer={handleOpenCustomizer}
                     onScrollToPreview={scrollToPreview}
                  />
               </div>

               {/* Step 2 — content */}
               <div>
                  <h2 className={STEP_HEADING}>Fill in the details</h2>

                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
                     <div className="flex flex-col gap-4">
                        <ColorCustomizer
                           design={design}
                           scheme={colorSchemes[design]}
                           onChange={setSchemeForDesign}
                           open={customizerOpen}
                           onOpenChange={setCustomizerOpen}
                        />

                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                           <MarksheetFields
                              content={content}
                              logoUrl={logoPreview}
                              onChange={setContent}
                              onLogoChange={handleLogoChange}
                           />
                           <InputError
                              className="mt-2"
                              message={errors.logo as string}
                           />
                        </div>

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

                     <div
                        id="marksheet-preview"
                        className="flex flex-col gap-4 self-start lg:sticky lg:top-6"
                     >
                        <span className="text-sm font-medium text-muted-foreground">
                           Live preview
                        </span>

                        <MarksheetPreview
                           design={design}
                           data={previewData}
                           colorScheme={colorSchemes[design]}
                        />

                        <p className="text-center text-xs text-muted-foreground">
                           Locked fields show sample values — each student gets
                           their own name, course, and marks.
                        </p>
                     </div>
                  </div>
               </div>

               <InputError message={errors.template_data as string} />
            </>
         )}
      </Form>
   );
};

export default MarksheetBuilderForm;
