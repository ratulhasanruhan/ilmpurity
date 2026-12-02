import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { update } from '@/routes/tutoring/profile';
import { useForm } from '@inertiajs/react';
import Section from './section';

const NONE = 'none';

const TeachingSection = ({
   profile,
   styles,
   onSaved,
}: {
   profile: TutorEditableProfile;
   styles: TutorProfileEditorProps['options']['teachingStyles'];
   onSaved: () => void;
}) => {
   const form = useForm({
      teaching_style: profile.teaching_style ?? NONE,
      best_for: profile.best_for.join(', '),
      experience_years: profile.experience_years,
      intro_video_url: profile.intro_video_url,
   });

   const save = () => {
      form.transform((data) => ({
         ...data,
         teaching_style:
            data.teaching_style === NONE ? null : data.teaching_style,
         best_for: data.best_for
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean),
         intro_video_url: data.intro_video_url || null,
      }));

      form.put(update.url('teaching'), {
         preserveScroll: true,
         onSuccess: onSaved,
      });
   };

   return (
      <Section
         title="How you teach"
         description="Help students judge whether your style suits them."
         processing={form.processing}
         onSubmit={save}
      >
         <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
               <Label>Teaching style</Label>
               <Select
                  value={form.data.teaching_style}
                  onValueChange={(value) =>
                     form.setData('teaching_style', value)
                  }
               >
                  <SelectTrigger>
                     <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                     <SelectItem value={NONE}>Not specified</SelectItem>
                     {styles.map((style) => (
                        <SelectItem key={style.value} value={style.value}>
                           {style.label}
                        </SelectItem>
                     ))}
                  </SelectContent>
               </Select>
               <InputError message={form.errors.teaching_style} />
            </div>

            <div className="space-y-1.5">
               <Label htmlFor="experience">Years of teaching experience</Label>
               <Input
                  id="experience"
                  type="number"
                  min={0}
                  max={60}
                  value={form.data.experience_years}
                  onChange={(event) =>
                     form.setData(
                        'experience_years',
                        Number(event.target.value),
                     )
                  }
               />
               <InputError message={form.errors.experience_years} />
            </div>
         </div>

         <div className="space-y-1.5">
            <Label htmlFor="best-for">Best for</Label>
            <Input
               id="best-for"
               placeholder="High school students, IELTS candidates"
               value={form.data.best_for}
               onChange={(event) =>
                  form.setData('best_for', event.target.value)
               }
            />
            <p className="text-xs text-muted-foreground">
               Separate with commas.
            </p>
            <InputError message={form.errors.best_for} />
         </div>

         <div className="space-y-1.5">
            <Label htmlFor="video">Intro video link (optional)</Label>
            <Input
               id="video"
               type="url"
               placeholder="https://"
               value={form.data.intro_video_url}
               onChange={(event) =>
                  form.setData('intro_video_url', event.target.value)
               }
            />
            <InputError message={form.errors.intro_video_url} />
         </div>
      </Section>
   );
};

export default TeachingSection;
