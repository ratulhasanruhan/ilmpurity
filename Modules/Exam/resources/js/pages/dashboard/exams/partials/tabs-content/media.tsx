import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { MediaPickerField } from '@/components/media-library/media-picker-field';
import { Card } from '@/components/ui/card';
import { update } from '@/routes/exams';
import { Form, usePage } from '@inertiajs/react';
import { useState } from 'react';

const Media = () => {
   const { props } = usePage<ExamUpdateProps>();
   const { tab, exam } = props;

   return (
      <Card className="container p-4 sm:p-6">
         <Form
            {...update.form(Number(exam.id))}
            transform={(formData) => ({
               ...formData,
               tab,
            })}
            encType="multipart/form-data"
            className="space-y-4"
         >
            {({ errors, processing }) => (
               <>
                  <div>
                     <MediaPickerField
                        label="Thumbnail"
                        name="thumbnail"
                        mediaUrlName="thumbnail_media_url"
                        accept={['images']}
                        defaultUrl={exam.thumbnail ?? null}
                        error={errors.thumbnail}
                     />
                     <p className="mt-1 text-xs text-gray-500">
                        Recommended size: 400x300px. Max size: 2MB
                     </p>
                  </div>

                  <LoadingButton
                     loading={processing}
                     className="float-end mt-4"
                  >
                     Save Changes
                  </LoadingButton>
               </>
            )}
         </Form>
      </Card>
   );
};

export default Media;
