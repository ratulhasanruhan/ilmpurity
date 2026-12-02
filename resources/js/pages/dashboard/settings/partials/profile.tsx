import { Form, usePage } from '@inertiajs/react';
import { Camera } from 'lucide-react';
import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { MediaPickerField } from '@/components/media-library/media-picker-field';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { update } from '@/routes/instructor';

const Profile = () => {
   const { props } = usePage<SharedData>();
   const { translate } = props;
   const { input, button, dashboard } = translate;
   const { name, photo } = props.auth.user;

   return (
      <Card className="p-4 sm:p-6">
         <Form
            {...update.form()}
            className="flex flex-col items-center gap-6 md:flex-row"
         >
            {({ processing, errors }) => (
               <>
                  <div className="flex w-full flex-col items-center text-center md:max-w-[250px]">
                     <MediaPickerField
                        label="Profile Photo"
                        name="photo"
                        mediaUrlName="photo_media_url"
                        accept={['images']}
                        defaultUrl={photo ?? null}
                        error={errors.photo}
                     />

                     <small className="text-gray-500 mt-2">
                        {dashboard.image_upload_requirements}
                     </small>
                  </div>

                  <div className="w-full">
                     <div className="mt-6 mb-10">
                        <Input
                           required
                           type="name"
                           name="name"
                           defaultValue={name}
                           placeholder={input.name_placeholder}
                        />

                        <InputError message={errors.name} className="mt-2" />
                     </div>

                     <LoadingButton loading={processing} className="h-9 w-full">
                        {button.save_changes}
                     </LoadingButton>
                  </div>
               </>
            )}
         </Form>
      </Card>
   );
};

export default Profile;
