import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import LandingLayout from '@/layouts/landing';
import { store } from '@/routes/tutoring/bookings';
import { show } from '@/routes/tutoring/tutors';
import { Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import {
   browserTimezone,
   formatMoney,
   formatRange,
   initials,
} from '../../../lib/format';

const Create = () => {
   const { tutor, slot, subjects, subjectId, quote, booking } =
      usePage<TutoringBookingCreateProps>().props;
   const timezone = browserTimezone();

   const form = useForm({
      starts_at: slot.starts_at,
      duration: slot.duration,
      subject_id: subjectId ? String(subjectId) : '',
      notes: '',
   });

   const tax = Math.round(quote.price * quote.tax_rate) / 100;
   const total = quote.price + tax;

   const submit = (event: FormEvent) => {
      event.preventDefault();
      form.post(store.url(tutor.slug));
   };

   return (
      <div className="container max-w-3xl py-8">
         <h1 className="mb-6 text-2xl font-bold">Review your booking</h1>

         <form onSubmit={submit} className="space-y-6">
            <Card>
               <CardContent className="flex items-center gap-4 pt-6">
                  <Avatar className="h-16 w-16">
                     {tutor.photo && <AvatarImage src={tutor.photo} alt="" />}
                     <AvatarFallback>{initials(tutor.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                     <Link
                        href={show.url(tutor.slug)}
                        className="text-lg font-semibold hover:underline"
                     >
                        {tutor.name}
                     </Link>
                     {tutor.headline && (
                        <p className="text-sm text-muted-foreground">
                           {tutor.headline}
                        </p>
                     )}
                  </div>
               </CardContent>
            </Card>

            <Card>
               <CardHeader>
                  <CardTitle className="text-base">Session</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <div>
                     <p className="font-medium">
                        {formatRange(slot.starts_at, slot.ends_at, timezone)}
                     </p>
                     <p className="text-sm text-muted-foreground">
                        {slot.duration} minutes · times shown in {timezone}
                     </p>
                  </div>

                  {subjects.length > 1 && (
                     <div className="space-y-1.5">
                        <Label>Subject</Label>
                        <Select
                           value={form.data.subject_id}
                           onValueChange={(value) =>
                              form.setData('subject_id', value)
                           }
                        >
                           <SelectTrigger>
                              <SelectValue placeholder="What will you study?" />
                           </SelectTrigger>
                           <SelectContent>
                              {subjects.map((subject) => (
                                 <SelectItem
                                    key={subject.id}
                                    value={String(subject.id)}
                                 >
                                    {subject.name}
                                 </SelectItem>
                              ))}
                           </SelectContent>
                        </Select>
                        <InputError message={form.errors.subject_id} />
                     </div>
                  )}

                  <div className="space-y-1.5">
                     <Label htmlFor="notes">
                        What would you like to work on? (optional)
                     </Label>
                     <Textarea
                        id="notes"
                        rows={3}
                        value={form.data.notes}
                        onChange={(event) =>
                           form.setData('notes', event.target.value)
                        }
                     />
                     <InputError message={form.errors.notes} />
                  </div>
               </CardContent>
            </Card>

            <Card>
               <CardHeader>
                  <CardTitle className="text-base">Price</CardTitle>
               </CardHeader>
               <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                     <span>
                        Session
                        {quote.is_trial && ' (trial price)'}
                        {quote.is_free_first && ' (first session free)'}
                     </span>
                     <span>
                        {quote.price === 0
                           ? 'Free'
                           : formatMoney(quote.price, quote.currency)}
                     </span>
                  </div>
                  {quote.list_price !== quote.price && (
                     <p className="text-xs text-muted-foreground">
                        Usually {formatMoney(quote.list_price, quote.currency)}
                     </p>
                  )}
                  {quote.price > 0 && quote.tax_rate > 0 && (
                     <div className="flex justify-between text-muted-foreground">
                        <span>Tax ({quote.tax_rate}%)</span>
                        <span>{formatMoney(tax, quote.currency)}</span>
                     </div>
                  )}
                  <div className="flex justify-between border-t pt-2 text-base font-semibold">
                     <span>Total</span>
                     <span>
                        {quote.price === 0
                           ? 'Free'
                           : formatMoney(total, quote.currency)}
                     </span>
                  </div>
               </CardContent>
            </Card>

            <ul className="space-y-1 text-sm text-muted-foreground">
               <li>
                  We hold this time for you for {booking.holdMinutes} minutes
                  while you pay.
               </li>
               <li>
                  {booking.approvalMode === 'auto'
                     ? 'Your session is confirmed as soon as payment goes through.'
                     : 'After you pay, the tutor confirms your session. If they decline or do not answer, you are refunded in full.'}
               </li>
            </ul>

            <LoadingButton
               type="submit"
               size="lg"
               loading={form.processing}
               disabled={
                  form.processing ||
                  (subjects.length > 1 && !form.data.subject_id)
               }
            >
               Continue to payment
            </LoadingButton>
         </form>
      </div>
   );
};

Create.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Create;
