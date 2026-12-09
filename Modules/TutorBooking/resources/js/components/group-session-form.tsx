import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import type { FormEvent } from 'react';

/**
 * The fields a group session is described by. `starts_at`/`booking_deadline`
 * are collected in the browser's timezone and sent as ISO strings.
 */
export interface GroupSessionFormValues {
   [key: string]: string | number | undefined;
   profile_id?: number;
   subject_id?: number;
   title: string;
   description: string;
   starts_at: string;
   duration_min: number;
   delivery: 'online' | 'offline';
   location: string;
   min_participants: number;
   max_participants: number;
   price: number;
   booking_deadline: string;
}

const toLocal = (iso: string) => {
   const d = new Date(iso);
   const pad = (n: number) => String(n).padStart(2, '0');
   return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
   <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
   </div>
);

const GroupSessionForm = ({
   subjects,
   tutors,
   initial,
   submitLabel,
   onSubmit,
}: {
   subjects: { id: number; name: string }[];
   tutors?: { id: number; name: string }[];
   initial?: Partial<GroupSessionFormValues>;
   submitLabel: string;
   onSubmit: (values: GroupSessionFormValues) => void;
}) => {
   const [values, setValues] = useState<GroupSessionFormValues>(() => {
      const { starts_at, booking_deadline, ...rest } = initial ?? {};

      return {
         title: '',
         description: '',
         duration_min: 60,
         delivery: 'online',
         location: '',
         min_participants: 1,
         max_participants: 10,
         price: 0,
         ...rest,
         starts_at: starts_at ? toLocal(starts_at) : '',
         booking_deadline: booking_deadline ? toLocal(booking_deadline) : '',
      };
   });

   const set = <K extends keyof GroupSessionFormValues>(
      key: K,
      value: GroupSessionFormValues[K],
   ) => setValues((current) => ({ ...current, [key]: value }));

   const submit = (event: FormEvent) => {
      event.preventDefault();
      onSubmit({
         ...values,
         starts_at: new Date(values.starts_at).toISOString(),
         booking_deadline: new Date(values.booking_deadline).toISOString(),
         subject_id: values.subject_id === 0 ? undefined : values.subject_id,
      });
   };

   return (
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
         {tutors && (
            <Field label="Tutor">
               <select
                  required
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  value={values.profile_id ?? ''}
                  onChange={(event) =>
                     set('profile_id', Number(event.target.value) || undefined)
                  }
               >
                  <option value="">Choose…</option>
                  {tutors.map((tutor) => (
                     <option key={tutor.id} value={tutor.id}>
                        {tutor.name}
                     </option>
                  ))}
               </select>
            </Field>
         )}
         <Field label="Title">
            <Input
               required
               minLength={3}
               maxLength={150}
               value={values.title}
               onChange={(event) => set('title', event.target.value)}
               placeholder="Integration problem solving"
            />
         </Field>
         {subjects.length > 0 && (
            <Field label="Subject">
               <select
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  value={values.subject_id ?? 0}
                  onChange={(event) =>
                     set('subject_id', Number(event.target.value) || undefined)
                  }
               >
                  <option value={0}>None</option>
                  {subjects.map((subject) => (
                     <option key={subject.id} value={subject.id}>
                        {subject.name}
                     </option>
                  ))}
               </select>
            </Field>
         )}
         <Field label="Date &amp; start time">
            <Input
               required
               type="datetime-local"
               value={values.starts_at}
               onChange={(event) => set('starts_at', event.target.value)}
            />
         </Field>
         <Field label="Duration (minutes)">
            <Input
               required
               type="number"
               min={15}
               max={480}
               value={values.duration_min}
               onChange={(event) => set('duration_min', Number(event.target.value))}
            />
         </Field>
         <Field label="Minimum participants">
            <Input
               required
               type="number"
               min={1}
               max={values.max_participants}
               value={values.min_participants}
               onChange={(event) =>
                  set('min_participants', Number(event.target.value))
               }
            />
         </Field>
         <Field label="Maximum participants">
            <Input
               required
               type="number"
               min={1}
               max={500}
               value={values.max_participants}
               onChange={(event) =>
                  set('max_participants', Number(event.target.value))
               }
            />
         </Field>
         <Field label="Price per student">
            <Input
               required
               type="number"
               min={0}
               step="0.01"
               value={values.price}
               onChange={(event) => set('price', Number(event.target.value))}
            />
         </Field>
         <Field label="Booking deadline">
            <Input
               required
               type="datetime-local"
               value={values.booking_deadline}
               onChange={(event) => set('booking_deadline', event.target.value)}
            />
         </Field>
         <Field label="Session type">
            <select
               className="w-full rounded-md border bg-background px-3 py-2 text-sm"
               value={values.delivery}
               onChange={(event) =>
                  set('delivery', event.target.value as 'online' | 'offline')
               }
            >
               <option value="online">Online</option>
               <option value="offline">Offline</option>
            </select>
         </Field>
         {values.delivery === 'offline' && (
            <Field label="Location">
               <Input
                  required
                  maxLength={200}
                  value={values.location}
                  onChange={(event) => set('location', event.target.value)}
               />
            </Field>
         )}
         <div className="sm:col-span-2 space-y-1.5">
            <Label>Description</Label>
            <textarea
               className="min-h-20 w-full rounded-md border bg-background px-3 py-2 text-sm"
               maxLength={2000}
               value={values.description}
               onChange={(event) => set('description', event.target.value)}
            />
         </div>
         <div className="sm:col-span-2">
            <Button type="submit">{submitLabel}</Button>
         </div>
      </form>
   );
};

export default GroupSessionForm;
