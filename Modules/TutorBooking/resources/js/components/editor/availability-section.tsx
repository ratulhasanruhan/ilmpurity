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
import { update } from '@/routes/tutoring/profile';
import { useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import Section from './section';

// Monday first, using 0 = Sunday ... 6 = Saturday like the server.
const DAYS = [
   { weekday: 1, name: 'Monday' },
   { weekday: 2, name: 'Tuesday' },
   { weekday: 3, name: 'Wednesday' },
   { weekday: 4, name: 'Thursday' },
   { weekday: 5, name: 'Friday' },
   { weekday: 6, name: 'Saturday' },
   { weekday: 0, name: 'Sunday' },
];

const DEFAULT_WINDOW = { starts_at: '09:00', ends_at: '17:00' };

const AvailabilitySection = ({
   profile,
   onSaved,
}: {
   profile: TutorEditableProfile;
   onSaved: () => void;
}) => {
   const form = useForm({
      rules: profile.rules,
      exceptions: profile.exceptions,
   });

   const setRules = (rules: TutorEditableRule[]) =>
      form.setData('rules', rules);

   const changeRule = (
      target: TutorEditableRule,
      key: 'starts_at' | 'ends_at',
      value: string,
   ) =>
      setRules(
         form.data.rules.map((rule) =>
            rule === target ? { ...rule, [key]: value } : rule,
         ),
      );

   const copyToWeekdays = () => {
      const monday = form.data.rules.filter((rule) => rule.weekday === 1);

      setRules([
         ...form.data.rules.filter(
            (rule) => ![1, 2, 3, 4, 5].includes(rule.weekday),
         ),
         ...[1, 2, 3, 4, 5].flatMap((weekday) =>
            monday.map((rule) => ({ ...rule, weekday })),
         ),
      ]);
   };

   const changeException = (
      index: number,
      changes: Partial<TutorEditableException>,
   ) =>
      form.setData(
         'exceptions',
         form.data.exceptions.map((exception, position) =>
            position === index ? { ...exception, ...changes } : exception,
         ),
      );

   const ruleError = (rule: TutorEditableRule) => {
      const index = form.data.rules.indexOf(rule);

      return (
         form.errors[`rules.${index}.ends_at`] ??
         form.errors[`rules.${index}.starts_at`]
      );
   };

   return (
      <Section
         title="Weekly hours"
         description={`Times are in your time zone (${profile.timezone}). Students see them converted to theirs.`}
         processing={form.processing}
         onSubmit={() =>
            form.put(update.url('availability'), {
               preserveScroll: true,
               onSuccess: onSaved,
            })
         }
      >
         <InputError message={form.errors.rules} />

         <div className="space-y-3">
            {DAYS.map(({ weekday, name }) => {
               const windows = form.data.rules.filter(
                  (rule) => rule.weekday === weekday,
               );

               return (
                  <div
                     key={weekday}
                     className="flex flex-wrap items-start gap-4 border-b pb-3"
                  >
                     <span className="w-24 pt-2 text-sm font-medium">
                        {name}
                     </span>

                     <div className="flex-1 space-y-2">
                        {windows.length === 0 && (
                           <p className="pt-2 text-sm text-muted-foreground">
                              Unavailable
                           </p>
                        )}
                        {windows.map((rule, position) => (
                           <div key={position}>
                              <div className="flex items-center gap-2">
                                 <Input
                                    type="time"
                                    className="w-32"
                                    aria-label={`${name} start`}
                                    value={rule.starts_at}
                                    onChange={(event) =>
                                       changeRule(
                                          rule,
                                          'starts_at',
                                          event.target.value,
                                       )
                                    }
                                 />
                                 <span aria-hidden="true">–</span>
                                 <Input
                                    type="time"
                                    className="w-32"
                                    aria-label={`${name} end`}
                                    value={rule.ends_at}
                                    onChange={(event) =>
                                       changeRule(
                                          rule,
                                          'ends_at',
                                          event.target.value,
                                       )
                                    }
                                 />
                                 <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    aria-label={`Remove ${name} window`}
                                    onClick={() =>
                                       setRules(
                                          form.data.rules.filter(
                                             (item) => item !== rule,
                                          ),
                                       )
                                    }
                                 >
                                    <Trash2 className="h-4 w-4" />
                                 </Button>
                              </div>
                              <InputError message={ruleError(rule)} />
                           </div>
                        ))}
                     </div>

                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                           setRules([
                              ...form.data.rules,
                              { weekday, ...DEFAULT_WINDOW },
                           ])
                        }
                     >
                        <Plus className="mr-1 h-3.5 w-3.5" />
                        Add hours
                     </Button>
                  </div>
               );
            })}
         </div>

         <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={copyToWeekdays}
         >
            Copy Monday's hours to Tuesday–Friday
         </Button>

         <div className="space-y-3 border-t pt-5">
            <div>
               <Label>Days off and extra hours</Label>
               <p className="text-xs text-muted-foreground">
                  Block a day (or part of it), or open extra time outside your
                  usual week.
               </p>
            </div>

            <InputError message={form.errors.exceptions} />

            {form.data.exceptions.map((exception, index) => (
               <div
                  key={index}
                  className="flex flex-wrap items-end gap-3 rounded-md border p-3"
               >
                  <div className="space-y-1.5">
                     <Label htmlFor={`ex-date-${index}`}>Date</Label>
                     <Input
                        id={`ex-date-${index}`}
                        type="date"
                        value={exception.date}
                        onChange={(event) =>
                           changeException(index, { date: event.target.value })
                        }
                     />
                  </div>
                  <div className="space-y-1.5">
                     <Label>Type</Label>
                     <Select
                        value={exception.kind}
                        onValueChange={(value) =>
                           changeException(index, {
                              kind: value as TutorEditableException['kind'],
                           })
                        }
                     >
                        <SelectTrigger className="w-40">
                           <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                           <SelectItem value="blocked">Day off</SelectItem>
                           <SelectItem value="extra">Extra hours</SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor={`ex-from-${index}`}>From</Label>
                     <Input
                        id={`ex-from-${index}`}
                        type="time"
                        className="w-32"
                        value={exception.starts_at}
                        onChange={(event) =>
                           changeException(index, {
                              starts_at: event.target.value,
                           })
                        }
                     />
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor={`ex-to-${index}`}>To</Label>
                     <Input
                        id={`ex-to-${index}`}
                        type="time"
                        className="w-32"
                        value={exception.ends_at}
                        onChange={(event) =>
                           changeException(index, {
                              ends_at: event.target.value,
                           })
                        }
                     />
                  </div>
                  <Button
                     type="button"
                     variant="ghost"
                     size="icon"
                     aria-label="Remove date"
                     onClick={() =>
                        form.setData(
                           'exceptions',
                           form.data.exceptions.filter(
                              (_, position) => position !== index,
                           ),
                        )
                     }
                  >
                     <Trash2 className="h-4 w-4" />
                  </Button>
                  <div className="w-full">
                     <InputError
                        message={
                           form.errors[`exceptions.${index}.starts_at`] ??
                           form.errors[`exceptions.${index}.ends_at`]
                        }
                     />
                     {exception.kind === 'blocked' && !exception.starts_at && (
                        <p className="text-xs text-muted-foreground">
                           Leave the times empty to block the whole day.
                        </p>
                     )}
                  </div>
               </div>
            ))}

            <Button
               type="button"
               variant="outline"
               size="sm"
               onClick={() =>
                  form.setData('exceptions', [
                     ...form.data.exceptions,
                     {
                        date: '',
                        kind: 'blocked',
                        starts_at: '',
                        ends_at: '',
                        note: '',
                     },
                  ])
               }
            >
               <Plus className="mr-1 h-3.5 w-3.5" />
               Add a date
            </Button>
         </div>
      </Section>
   );
};

export default AvailabilitySection;
