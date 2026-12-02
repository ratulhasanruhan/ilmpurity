import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { update } from '@/routes/frontend-pages';
import { Form, usePage } from '@inertiajs/react';
import { useEditor } from '@/frontend/hooks/use-editor';
import { MediaPickerField } from '@/components/media-library/media-picker-field';
import {
   PAGE_SENTINEL_ELEMENT_ID,
   useTranslatableText,
} from '@/frontend/hooks/use-translatable-text';

const TranslatedPageFields = ({ page }: { page: ProjectPage }) => {
   const pageElement = {
      id: PAGE_SENTINEL_ELEMENT_ID,
      content: { page_title: page.title, page_description: page.description },
   } as unknown as EditorElement;

   const title = useTranslatableText(pageElement, 'page_title');
   const description = useTranslatableText(pageElement, 'page_description');

   return (
      <div className="space-y-5 p-5">
         <p className="text-sm text-muted-foreground">
            Translating the page title and description. Structure, banner, and
            other page settings stay tied to the default language — save from
            the toolbar above once you&apos;re done.
         </p>

         <div className="grid gap-2">
            <Label htmlFor="translated-title">Page Title</Label>
            <Input
               id="translated-title"
               value={title.value}
               onChange={(e) => title.commit(e.target.value)}
               placeholder="Page Title"
            />
         </div>

         <div className="grid gap-2">
            <Label htmlFor="translated-description">Description</Label>
            <Textarea
               id="translated-description"
               rows={6}
               value={description.value}
               onChange={(e) => description.commit(e.target.value)}
               placeholder="Page Description"
               className="min-h-[100px]"
            />
         </div>
      </div>
   );
};

const SettingsTab = () => {
   const { props } = usePage<EditorProps>();
   const { page } = props;
   const { editor } = useEditor();

   if (!editor.editor.isDefaultLocale) {
      return <TranslatedPageFields page={page} />;
   }

   return (
      <Form
         {...update.form({ page: page.id })}
         transform={(formData) => ({
            ...formData,
            type: page.type,
         })}
         options={{ preserveScroll: true }}
      >
         {({ errors, processing }) => (
            <div className="space-y-5 p-5">
               <div className="grid gap-2">
                  <Label htmlFor="title">
                     SEO Meta Title <span className="text-red-500">*</span>
                  </Label>

                  <Input
                     id="title"
                     name="title"
                     type="text"
                     required
                     defaultValue={page.title}
                     placeholder="Page Title"
                  />

                  <InputError message={errors.title} />
               </div>

               <div className="grid gap-2">
                  <Label htmlFor="description">SEO Meta Description</Label>

                  <Textarea
                     id="description"
                     name="description"
                     rows={6}
                     defaultValue={page.description || ''}
                     placeholder="Page Description"
                     className="min-h-[100px]"
                  />

                  <InputError message={errors.description} />
               </div>

               <div className="grid gap-2">
                  <MediaPickerField
                     label="SEO OG Image"
                     name="banner"
                     mediaUrlName="banner_media_url"
                     accept={['images']}
                     defaultUrl={page.banner || null}
                     error={errors.banner}
                  />
               </div>

               <div className="pt-3">
                  <LoadingButton
                     loading={processing}
                     type="submit"
                     className="w-full"
                  >
                     Save Changes
                  </LoadingButton>
               </div>
            </div>
         )}
      </Form>
   );
};

export default SettingsTab;
