import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { update } from '@/routes/tutoring/profile';
import { useForm } from '@inertiajs/react';
import { browserTimezone } from '../../lib/format';
import Section from './section';

const MIN_BIO = 50;

const timezones = (): string[] =>
   typeof Intl.supportedValuesOf === 'function'
      ? Intl.supportedValuesOf('timeZone')
      : ['UTC'];

const BasicsSection = ({
   profile,
   onSaved,
}: {
   profile: TutorEditableProfile;
   onSaved: () => void;
}) => {
   const form = useForm({
      headline: profile.headline,
      bio: profile.bio,
      country: profile.country,
      city: profile.city,
      timezone: profile.timezone,
      languages: profile.languages.join(', '),
      facebook: profile.social_links.facebook ?? '',
      linkedin: profile.social_links.linkedin ?? '',
      youtube: profile.social_links.youtube ?? '',
      website: profile.social_links.website ?? '',
   });

   const save = () => {
      form.transform((data) => ({
         headline: data.headline,
         bio: data.bio,
         country: data.country,
         city: data.city,
         timezone: data.timezone,
         languages: data.languages
            .split(',')
            .map((language) => language.trim())
            .filter(Boolean),
         social_links: {
            ...(data.facebook.trim() && { facebook: data.facebook.trim() }),
            ...(data.linkedin.trim() && { linkedin: data.linkedin.trim() }),
            ...(data.youtube.trim() && { youtube: data.youtube.trim() }),
            ...(data.website.trim() && { website: data.website.trim() }),
         },
      }));

      form.put(update.url('basics'), {
         preserveScroll: true,
         onSuccess: onSaved,
      });
   };

   return (
      <Section
         title="About you"
         description="What students see first on your profile."
         processing={form.processing}
         onSubmit={save}
      >
         <div className="space-y-1.5">
            <Label htmlFor="headline">Headline</Label>
            <Input
               id="headline"
               maxLength={120}
               placeholder="e.g. Patient maths tutor for GCSE and A-level"
               value={form.data.headline}
               onChange={(event) =>
                  form.setData('headline', event.target.value)
               }
            />
            <InputError message={form.errors.headline} />
         </div>

         <div className="space-y-1.5">
            <Label htmlFor="bio">About you</Label>
            <Textarea
               id="bio"
               rows={6}
               value={form.data.bio}
               onChange={(event) => form.setData('bio', event.target.value)}
            />
            <p className="text-xs text-muted-foreground">
               {form.data.bio.trim().length} characters (at least {MIN_BIO})
            </p>
            <InputError message={form.errors.bio} />
         </div>

         <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
               <Label htmlFor="country">Country</Label>
               <Input
                  id="country"
                  value={form.data.country}
                  onChange={(event) =>
                     form.setData('country', event.target.value)
                  }
               />
               <InputError message={form.errors.country} />
            </div>
            <div className="space-y-1.5">
               <Label htmlFor="city">City (optional)</Label>
               <Input
                  id="city"
                  value={form.data.city}
                  onChange={(event) => form.setData('city', event.target.value)}
               />
               <InputError message={form.errors.city} />
            </div>
         </div>

         <div className="space-y-1.5">
            <Label>Your time zone</Label>
            <div className="flex flex-wrap items-center gap-2">
               <Select
                  value={form.data.timezone}
                  onValueChange={(value) => form.setData('timezone', value)}
               >
                  <SelectTrigger className="w-72">
                     <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                     {timezones().map((zone) => (
                        <SelectItem key={zone} value={zone}>
                           {zone}
                        </SelectItem>
                     ))}
                  </SelectContent>
               </Select>
               <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => form.setData('timezone', browserTimezone())}
               >
                  Use my browser's
               </Button>
            </div>
            <p className="text-xs text-muted-foreground">
               Your weekly hours are set in this time zone. Students see them
               converted to theirs.
            </p>
            <InputError message={form.errors.timezone} />
         </div>

         <div className="space-y-1.5">
            <Label>Social links (optional)</Label>
            <div className="grid gap-3 sm:grid-cols-2">
               {(
                  [
                     ['facebook', 'Facebook'],
                     ['linkedin', 'LinkedIn'],
                     ['youtube', 'YouTube'],
                     ['website', 'Website'],
                  ] as const
               ).map(([key, label]) => (
                  <Input
                     key={key}
                     type="url"
                     placeholder={`${label} URL`}
                     value={form.data[key]}
                     onChange={(event) => form.setData(key, event.target.value)}
                  />
               ))}
            </div>
            <InputError message={form.errors.social_links} />
         </div>

         <div className="space-y-1.5">
            <Label htmlFor="languages">Languages you teach in</Label>
            <Input
               id="languages"
               placeholder="English, Spanish"
               value={form.data.languages}
               onChange={(event) =>
                  form.setData('languages', event.target.value)
               }
            />
            <p className="text-xs text-muted-foreground">
               Separate languages with commas.
            </p>
            <InputError message={form.errors.languages} />
         </div>
      </Section>
   );
};

export default BasicsSection;
