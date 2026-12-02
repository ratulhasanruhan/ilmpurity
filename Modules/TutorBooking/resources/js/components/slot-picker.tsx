import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { create } from '@/routes/tutoring/bookings';
import { slots } from '@/routes/tutoring/tutors';
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {
   browserTimezone,
   formatDay,
   formatMoney,
   formatTime,
} from '../lib/format';

const POLL_MS = 30_000;
const WEEK = 7;

/**
 * The booking widget on a tutor's profile: pick a length, a day and a start
 * time. Times come from the server as UTC instants and are shown in the
 * viewer's own time zone; the list refreshes every 30 seconds so a slot that
 * someone else just took disappears.
 */
const SlotPicker = ({
   slug,
   durations,
   defaultDuration,
   maxAdvanceDays,
   rate,
   currency,
   subjects,
   canBook,
}: {
   slug: string;
   durations: number[];
   defaultDuration: number;
   maxAdvanceDays: number;
   rate: number;
   currency: string;
   subjects: { id: number; name: string }[];
   canBook: boolean;
}) => {
   const timezone = browserTimezone();
   const [duration, setDuration] = useState(defaultDuration);
   const [weekOffset, setWeekOffset] = useState(0);
   const [counts, setCounts] = useState<Record<string, number>>({});
   const [date, setDate] = useState<string | null>(null);
   const [daySlots, setDaySlots] = useState<TutorSlot[]>([]);
   const [selected, setSelected] = useState<TutorSlot | null>(null);
   const [loading, setLoading] = useState(true);
   const [failed, setFailed] = useState(false);
   const [subjectId, setSubjectId] = useState(
      subjects.length === 1 ? String(subjects[0].id) : '',
   );

   const from = (() => {
      const start = new Date();
      start.setDate(start.getDate() + weekOffset * WEEK);

      return new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(
         start,
      );
   })();

   useEffect(() => {
      let cancelled = false;
      const controller = new AbortController();

      const load = async () => {
         try {
            const response = await fetch(
               slots.url(slug, {
                  query: {
                     duration,
                     timezone,
                     from,
                     days: WEEK,
                     ...(date ? { date } : {}),
                  },
               }),
               {
                  headers: { Accept: 'application/json' },
                  signal: controller.signal,
               },
            );

            if (!response.ok) {
               throw new Error(String(response.status));
            }

            const data: TutorSlotsResponse = await response.json();

            if (cancelled) {
               return;
            }

            setCounts(data.counts);
            setDaySlots(data.slots ?? []);
            setFailed(false);
            setSelected((current) =>
               current &&
               (data.slots ?? []).some(
                  (slot) => slot.starts_at === current.starts_at,
               )
                  ? current
                  : null,
            );
         } catch (error) {
            if (!cancelled && (error as Error).name !== 'AbortError') {
               setFailed(true);
            }
         } finally {
            if (!cancelled) {
               setLoading(false);
            }
         }
      };

      void load();

      const timer = window.setInterval(() => {
         if (document.visibilityState === 'visible') {
            void load();
         }
      }, POLL_MS);

      return () => {
         cancelled = true;
         controller.abort();
         window.clearInterval(timer);
      };
   }, [slug, duration, timezone, from, date]);

   const days = Object.keys(counts);
   const price = (rate * duration) / 60;
   const lastWeek = Math.ceil(maxAdvanceDays / WEEK) - 1;

   return (
      <div className="space-y-4">
         <div className="space-y-1.5">
            <Label>Session length</Label>
            <Select
               value={String(duration)}
               onValueChange={(value) => {
                  setLoading(true);
                  setDuration(Number(value));
                  setSelected(null);
               }}
            >
               <SelectTrigger>
                  <SelectValue />
               </SelectTrigger>
               <SelectContent>
                  {durations.map((minutes) => (
                     <SelectItem key={minutes} value={String(minutes)}>
                        {minutes} minutes ·{' '}
                        {formatMoney((rate * minutes) / 60, currency)}
                     </SelectItem>
                  ))}
               </SelectContent>
            </Select>
         </div>

         {subjects.length > 1 && (
            <div className="space-y-1.5">
               <Label>Subject</Label>
               <Select value={subjectId} onValueChange={setSubjectId}>
                  <SelectTrigger>
                     <SelectValue placeholder="What will you study?" />
                  </SelectTrigger>
                  <SelectContent>
                     {subjects.map((subject) => (
                        <SelectItem key={subject.id} value={String(subject.id)}>
                           {subject.name}
                        </SelectItem>
                     ))}
                  </SelectContent>
               </Select>
            </div>
         )}

         <div>
            <div className="mb-2 flex items-center justify-between">
               <Label>Pick a day</Label>
               <div className="flex gap-1">
                  <Button
                     type="button"
                     variant="outline"
                     size="sm"
                     disabled={weekOffset === 0}
                     onClick={() => {
                        setLoading(true);
                        setWeekOffset(weekOffset - 1);
                     }}
                     aria-label="Previous week"
                  >
                     ‹
                  </Button>
                  <Button
                     type="button"
                     variant="outline"
                     size="sm"
                     disabled={weekOffset >= lastWeek}
                     onClick={() => {
                        setLoading(true);
                        setWeekOffset(weekOffset + 1);
                     }}
                     aria-label="Next week"
                  >
                     ›
                  </Button>
               </div>
            </div>

            <div
               className="grid grid-cols-7 gap-1"
               role="radiogroup"
               aria-label="Day"
            >
               {days.map((day) => {
                  const open = counts[day] > 0;

                  return (
                     <button
                        key={day}
                        type="button"
                        role="radio"
                        aria-checked={date === day}
                        disabled={!open}
                        onClick={() => {
                           setLoading(true);
                           setDate(day);
                           setSelected(null);
                        }}
                        className={cn(
                           'rounded-md border px-1 py-2 text-center text-xs',
                           date === day
                              ? 'border-primary bg-primary text-primary-foreground'
                              : open
                                ? 'hover:bg-muted'
                                : 'cursor-not-allowed opacity-40',
                        )}
                     >
                        <span className="block font-medium">
                           {formatDay(day, timezone).split(' ')[0]}
                        </span>
                        <span className="block">
                           {formatDay(day, timezone)
                              .split(' ')
                              .slice(1)
                              .join(' ')}
                        </span>
                        <span className="block text-[10px]">
                           {open ? `${counts[day]} open` : '–'}
                        </span>
                     </button>
                  );
               })}
            </div>
         </div>

         <div>
            <Label className="mb-2 block">
               {date
                  ? `Start times on ${formatDay(date, timezone)}`
                  : 'Start times'}
            </Label>

            {failed && (
               <p className="text-sm text-destructive" role="alert">
                  Could not load times. Retrying shortly.
               </p>
            )}

            {!date && !loading && (
               <p className="text-sm text-muted-foreground">
                  {days.some((day) => counts[day] > 0)
                     ? 'Choose a day to see start times.'
                     : 'No open times this week. Try the next week.'}
               </p>
            )}

            {date && daySlots.length === 0 && !loading && (
               <p className="text-sm text-muted-foreground">
                  No times left on this day.
               </p>
            )}

            <div
               className="grid grid-cols-3 gap-2"
               role="radiogroup"
               aria-label="Start time"
            >
               {daySlots.map((slot) => (
                  <button
                     key={slot.starts_at}
                     type="button"
                     role="radio"
                     aria-checked={selected?.starts_at === slot.starts_at}
                     onClick={() => setSelected(slot)}
                     className={cn(
                        'rounded-md border px-2 py-1.5 text-sm',
                        selected?.starts_at === slot.starts_at
                           ? 'border-primary bg-primary text-primary-foreground'
                           : 'hover:bg-muted',
                     )}
                  >
                     {formatTime(slot.starts_at, timezone)}
                  </button>
               ))}
            </div>
         </div>

         {selected && (
            <div className="rounded-lg bg-muted/50 p-3 text-sm">
               <p className="font-medium">
                  {formatDay(date ?? '', timezone)} ·{' '}
                  {formatTime(selected.starts_at, timezone)} –{' '}
                  {formatTime(selected.ends_at, timezone)}
               </p>
               <p className="text-muted-foreground">
                  {duration} minutes · {formatMoney(price, currency)}
               </p>
            </div>
         )}

         {canBook && (
            <Button
               asChild={
                  Boolean(selected) &&
                  (subjects.length < 2 || Boolean(subjectId))
               }
               disabled={!selected || (subjects.length > 1 && !subjectId)}
               className="w-full"
            >
               {selected && (subjects.length < 2 || subjectId) ? (
                  <Link
                     href={create.url(slug, {
                        query: {
                           starts_at: selected.starts_at,
                           duration,
                           ...(subjectId ? { subject_id: subjectId } : {}),
                        },
                     })}
                  >
                     Continue
                  </Link>
               ) : (
                  <span>{selected ? 'Choose a subject' : 'Choose a time'}</span>
               )}
            </Button>
         )}

         <p className="text-xs text-muted-foreground">
            Times are shown in your time zone ({timezone}).
         </p>
      </div>
   );
};

export default SlotPicker;
