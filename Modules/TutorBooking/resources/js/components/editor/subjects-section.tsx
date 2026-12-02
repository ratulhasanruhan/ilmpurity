import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';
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

const DEFAULT_LEVEL = 'advanced';

const SubjectsSection = ({
   profile,
   options,
   currency,
   onSaved,
}: {
   profile: TutorEditableProfile;
   options: TutorProfileEditorProps['options'];
   currency: string;
   onSaved: () => void;
}) => {
   const form = useForm({
      hourly_rate: profile.hourly_rate,
      trial_rate: profile.trial_rate,
      subjects: profile.subjects,
   });

   const selected = (id: number) =>
      form.data.subjects.find((subject) => subject.subject_id === id);

   const toggle = (id: number, checked: boolean) =>
      form.setData(
         'subjects',
         checked
            ? [
                 ...form.data.subjects,
                 { subject_id: id, level: DEFAULT_LEVEL, rate: '' },
              ]
            : form.data.subjects.filter((subject) => subject.subject_id !== id),
      );

   const change = (id: number, key: 'level' | 'rate', value: string | null) =>
      form.setData(
         'subjects',
         form.data.subjects.map((subject) =>
            subject.subject_id === id ? { ...subject, [key]: value } : subject,
         ),
      );

   return (
      <Section
         title="Subjects and rates"
         description={`Prices are in ${currency}.`}
         processing={form.processing}
         onSubmit={() =>
            form.put(update.url('subjects'), {
               preserveScroll: true,
               onSuccess: onSaved,
            })
         }
      >
         <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
               <Label htmlFor="hourly">Hourly rate</Label>
               <Input
                  id="hourly"
                  type="number"
                  min={1}
                  step="0.01"
                  value={form.data.hourly_rate}
                  onChange={(event) =>
                     form.setData('hourly_rate', event.target.value)
                  }
               />
               <p className="text-xs text-muted-foreground">
                  A 30 minute session costs half of this.
               </p>
               <InputError message={form.errors.hourly_rate} />
            </div>
            <div className="space-y-1.5">
               <Label htmlFor="trial">Trial session price (optional)</Label>
               <Input
                  id="trial"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.data.trial_rate}
                  onChange={(event) =>
                     form.setData('trial_rate', event.target.value)
                  }
               />
               <p className="text-xs text-muted-foreground">
                  A lower price for a student's first session with you.
               </p>
               <InputError message={form.errors.trial_rate} />
            </div>
         </div>

         <div className="space-y-4">
            <Label>What you teach</Label>
            <InputError
               message={
                  form.errors.subjects ??
                  Object.entries(form.errors).find(([key]) =>
                     key.startsWith('subjects.'),
                  )?.[1]
               }
            />

            {options.subjectGroups.length === 0 && (
               <p className="text-sm text-muted-foreground">
                  No subjects are available yet. Ask the site administrator to
                  add some.
               </p>
            )}

            {options.subjectGroups.map((group) => (
               <fieldset key={group.name} className="space-y-2">
                  <legend className="mb-1 text-sm font-medium">
                     {group.name}
                  </legend>
                  {group.subjects.map((subject) => {
                     const chosen = selected(subject.id);

                     return (
                        <div
                           key={subject.id}
                           className="flex flex-wrap items-center gap-3 rounded-md border p-2"
                        >
                           <label className="flex min-w-40 items-center gap-2 text-sm">
                              <Checkbox
                                 checked={Boolean(chosen)}
                                 onCheckedChange={(checked) =>
                                    toggle(subject.id, checked === true)
                                 }
                              />
                              {subject.name}
                           </label>

                           {chosen && (
                              <>
                                 <Select
                                    value={chosen.level ?? DEFAULT_LEVEL}
                                    onValueChange={(value) =>
                                       change(subject.id, 'level', value)
                                    }
                                 >
                                    <SelectTrigger
                                       className="w-36 capitalize"
                                       aria-label={`Level for ${subject.name}`}
                                    >
                                       <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                       {options.levels.map((level) => (
                                          <SelectItem
                                             key={level}
                                             value={level}
                                             className="capitalize"
                                          >
                                             {level}
                                          </SelectItem>
                                       ))}
                                    </SelectContent>
                                 </Select>
                                 <Input
                                    type="number"
                                    min={1}
                                    step="0.01"
                                    className="w-44"
                                    placeholder="Own hourly rate"
                                    aria-label={`Hourly rate for ${subject.name}`}
                                    value={chosen.rate}
                                    onChange={(event) =>
                                       change(
                                          subject.id,
                                          'rate',
                                          event.target.value,
                                       )
                                    }
                                 />
                              </>
                           )}
                        </div>
                     );
                  })}
               </fieldset>
            ))}
         </div>
      </Section>
   );
};

export default SubjectsSection;
