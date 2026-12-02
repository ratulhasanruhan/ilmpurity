import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import React from 'react';
import { useEditor } from '@/frontend/hooks/use-editor';
import { useTranslatableText } from '@/frontend/hooks/use-translatable-text';
import { MediaPickerDialog } from '@/components/media-library/media-picker-dialog';

const ImageSettings = ({
   changeCustomValues,
}: {
   changeCustomValues: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
   const { editor, dispatch } = useEditor();
   const { value: alt } = useTranslatableText(
      editor.editor.selectedElement,
      'alt',
   );
   const [pickerOpen, setPickerOpen] = React.useState(false);

   const handleMediaSelect = (item: { url: string }) => {
      // Dispatch a manual change event or dispatch the action directly
      const syntheticEvent = {
         target: {
            id: 'src',
            value: item.url,
         },
      } as React.ChangeEvent<HTMLInputElement>;
      changeCustomValues(syntheticEvent);
   };

   return (
      editor.editor.selectedElement.type === 'image' && (
         <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
               <Label>Image Source (URL)</Label>
               <div className="flex items-center gap-2">
                  <Input
                     id="src"
                     placeholder="https://domain.example.com/image.jpg"
                     onChange={changeCustomValues}
                     disabled={!editor.editor.isDefaultLocale}
                     value={
                        typeof editor.editor.selectedElement.content ===
                           'object' &&
                        !Array.isArray(editor.editor.selectedElement.content) &&
                        editor.editor.selectedElement.content !== null &&
                        'src' in editor.editor.selectedElement.content
                           ? (editor.editor.selectedElement.content as any).src
                           : ''
                     }
                  />
                  <Button
                     type="button"
                     variant="outline"
                     size="sm"
                     className="px-3"
                     onClick={() => setPickerOpen(true)}
                     disabled={!editor.editor.isDefaultLocale}
                  >
                     Browse
                  </Button>
               </div>
            </div>
            <div className="flex flex-col gap-2">
               <Label>Alternative Text</Label>
               <Input
                  id="alt"
                  placeholder="Describe the image"
                  onChange={changeCustomValues}
                  value={alt}
               />
            </div>
            <MediaPickerDialog
               open={pickerOpen}
               onOpenChange={setPickerOpen}
               accept={['images']}
               onSelect={handleMediaSelect}
            />
         </div>
      )
   );
};

export default ImageSettings;
