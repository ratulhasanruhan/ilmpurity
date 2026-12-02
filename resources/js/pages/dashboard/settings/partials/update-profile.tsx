import { Form, useForm, usePage } from '@inertiajs/react';
import { Camera } from 'lucide-react';
import { useCallback, useState } from 'react';
import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { MediaPickerField } from '@/components/media-library/media-picker-field';
import TagInput from '@/components/tag-input';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { update } from '@/routes/instructor';

interface SocialLink {
   host: string;
   profile_link: string;
}

type SocialLinksMap = {
   website: string;
   github: string;
   twitter: string;
   linkedin: string;
};

const emptySocialLinks = (): SocialLinksMap => ({
   website: '',
   github: '',
   twitter: '',
   linkedin: '',
});

const parseSocialLinks = (socialLinksData: unknown): SocialLinksMap => {
   if (!socialLinksData) {
      return emptySocialLinks();
   }

   try {
      const links: SocialLink[] =
         typeof socialLinksData === 'string'
            ? JSON.parse(socialLinksData)
            : (socialLinksData as SocialLink[]);

      const linkMap = emptySocialLinks();

      links.forEach((link) => {
         if (link.host in linkMap) {
            linkMap[link.host as keyof SocialLinksMap] = link.profile_link;
         }
      });

      return linkMap;
   } catch {
      return emptySocialLinks();
   }
};

const UpdateProfile = ({ instructor }: { instructor: Instructor }) => {
   const { auth, errors } = usePage<SharedData>().props;
   const user = auth.user;

   // Parse skills if they're stored as a string
   const initialSkills = instructor?.skills
      ? typeof instructor.skills === 'string'
         ? JSON.parse(instructor.skills)
         : instructor.skills
      : [];

   const { data, setData } = useForm({
      socialLinks: parseSocialLinks(user.social_links),
      skills: initialSkills as any[],
   });

   const formatSocialLinks = useCallback((links: SocialLinksMap): any[] => {
      return Object.entries(links)
         .filter(([_, value]) => value)
         .map(([host, profile_link]) => ({ host, profile_link }));
   }, []);

   const updateSocialLink = useCallback(
      (platform: keyof SocialLinksMap, value: string) => {
         setData('socialLinks', { ...data.socialLinks, [platform]: value });
      },
      [data.socialLinks, setData],
   );

   return (
      <Form
         {...update.form()}
         transform={(formData) => ({
            ...formData,
            social_links: formatSocialLinks(data.socialLinks),
            user_id: user.id,
            skills: data.skills,
         })}
         className="space-y-6 rounded-lg border bg-card p-6 shadow"
      >
         {({ processing }) => (
            <>
               <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <div className="flex w-full flex-col items-center space-y-3 text-center md:max-w-[160px]">
                     <MediaPickerField
                        label="Profile Photo"
                        name="photo"
                        mediaUrlName="photo_media_url"
                        accept={['images']}
                        defaultUrl={user.photo ?? null}
                        error={errors.photo}
                     />

                     <small className="text-xs text-gray-500">
                        Allowed: JPG, JPEG, PNG, SVG File, Maximum 2MB
                     </small>
                  </div>

                  <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
                     <div>
                        <Label>Website</Label>
                        <Input
                           type="url"
                           value={data.socialLinks.website}
                           onChange={(e) =>
                              updateSocialLink('website', e.target.value)
                           }
                           placeholder="https://example.com"
                        />
                     </div>

                     <div>
                        <Label>GitHub</Label>
                        <Input
                           type="url"
                           value={data.socialLinks.github}
                           onChange={(e) =>
                              updateSocialLink('github', e.target.value)
                           }
                           placeholder="https://github.com/my-profile"
                        />
                     </div>

                     <div>
                        <Label>Twitter</Label>
                        <Input
                           type="url"
                           value={data.socialLinks.twitter}
                           onChange={(e) =>
                              updateSocialLink('twitter', e.target.value)
                           }
                           placeholder="https://twitter.com/my-profile"
                        />
                     </div>

                     <div>
                        <Label htmlFor="linkedin">LinkedIn</Label>
                        <Input
                           id="linkedin"
                           value={data.socialLinks.linkedin}
                           onChange={(e) =>
                              updateSocialLink('linkedin', e.target.value)
                           }
                           placeholder="https://linkedin.com/my-profile"
                        />
                     </div>
                  </div>
               </div>

               <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                     id="name"
                     name="name"
                     defaultValue={user.name || ''}
                     placeholder="John Doe"
                  />
                  <InputError message={errors.name} />
               </div>

               {((user.role === 'admin' && user.instructor_id) ||
                  user.role === 'instructor') && (
                  <>
                     <div>
                        <Label>Designation</Label>
                        <Input
                           name="designation"
                           defaultValue={instructor?.designation || ''}
                           placeholder="Software Engineer"
                        />
                        <InputError message={errors.designation} />
                     </div>
                     {user.role === 'instructor' && (
                        <div className="space-y-1.5">
                           <MediaPickerField
                              label="Resume"
                              name="resume"
                              mediaUrlName="resume_media_url"
                              accept={['documents']}
                              defaultUrl={instructor?.resume}
                              error={errors.resume}
                           />
                        </div>
                     )}
                     <div>
                        <Label>Skills</Label>
                        <TagInput
                           defaultTags={data.skills}
                           placeholder="Enter the skills as a tag"
                           onChange={(values: any) => setData('skills', values)}
                        />
                     </div>
                     <div>
                        <Label>Biography</Label>
                        <Textarea
                           rows={5}
                           required
                           name="biography"
                           defaultValue={instructor?.biography || ''}
                           placeholder="Write about yourself"
                        />
                        <InputError message={errors.biography} />
                     </div>
                  </>
               )}

               <div className="flex items-center justify-end">
                  <LoadingButton loading={processing}>
                     Save Changes
                  </LoadingButton>
               </div>
            </>
         )}
      </Form>
   );
};

export default UpdateProfile;
