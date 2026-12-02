import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import { cancel, show } from '@/routes/tutoring/bookings';
import checkout from '@/routes/tutoring/checkout';
import { show as tutorShow } from '@/routes/tutoring/tutors';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import HoldCountdown from '../../components/hold-countdown';
import { browserTimezone, formatMoney, formatRange } from '../../lib/format';

const Checkout = () => {
   const { booking, isFree, payUrl, approvalMode, taxRate, credit } =
      usePage<TutoringCheckoutProps>().props;
   const timezone = browserTimezone();
   const [expired, setExpired] = useState(false);

   const tax = Math.round(booking.price * taxRate) / 100;

   return (
      <div className="container max-w-2xl py-8">
         <h1 className="mb-6 text-2xl font-bold">Confirm and pay</h1>

         {booking.hold_expires_at && !expired && (
            <p
               role="status"
               className="mb-6 rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-900"
            >
               We are holding this time for you for{' '}
               <strong>
                  <HoldCountdown
                     expiresAt={booking.hold_expires_at}
                     onExpire={() => setExpired(true)}
                  />
               </strong>
               . After that it is released to other students.
            </p>
         )}

         {expired && (
            <div
               role="alert"
               className="mb-6 space-y-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm"
            >
               <p>Your reservation expired.</p>
               <Button
                  type="button"
                  onClick={() =>
                     router.visit(tutorShow.url(booking.tutor_slug))
                  }
               >
                  Choose a time again
               </Button>
            </div>
         )}

         <Card>
            <CardHeader>
               <CardTitle className="text-base">
                  Session with {booking.with.name}
               </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
               <div>
                  <p className="font-medium">
                     {formatRange(booking.starts_at, booking.ends_at, timezone)}
                  </p>
                  <p className="text-muted-foreground">
                     {[booking.subject, `${booking.duration_min} minutes`]
                        .filter(Boolean)
                        .join(' · ')}
                  </p>
               </div>

               <div className="space-y-1 border-t pt-4">
                  <div className="flex justify-between">
                     <span>Session</span>
                     <span>
                        {isFree
                           ? 'Free'
                           : formatMoney(booking.price, booking.currency)}
                     </span>
                  </div>
                  {!isFree && taxRate > 0 && (
                     <div className="flex justify-between text-muted-foreground">
                        <span>Tax ({taxRate}%)</span>
                        <span>{formatMoney(tax, booking.currency)}</span>
                     </div>
                  )}
                  <div className="flex justify-between pt-1 text-base font-semibold">
                     <span>Total</span>
                     <span>
                        {isFree
                           ? 'Free'
                           : formatMoney(booking.price + tax, booking.currency)}
                     </span>
                  </div>
               </div>

               <p className="text-muted-foreground">
                  {approvalMode === 'auto'
                     ? 'Your session is confirmed as soon as you pay.'
                     : 'The tutor has to confirm your session. You are refunded in full if they decline or do not answer.'}
               </p>

               <div className="flex flex-wrap gap-3 pt-2">
                  {isFree ? (
                     <Button
                        type="button"
                        size="lg"
                        disabled={expired}
                        onClick={() =>
                           router.post(checkout.free.url(booking.uuid))
                        }
                     >
                        Confirm booking
                     </Button>
                  ) : (
                     // The payment page is rendered by Billing, outside Inertia.
                     <Button asChild size="lg" disabled={expired}>
                        <a href={payUrl}>Pay now</a>
                     </Button>
                  )}
                  {!isFree && credit.covers && (
                     <Button
                        type="button"
                        size="lg"
                        variant="secondary"
                        disabled={expired}
                        onClick={() =>
                           router.post(checkout.credit.url(booking.uuid))
                        }
                     >
                        Pay with credit (
                        {formatMoney(credit.balance, booking.currency)})
                     </Button>
                  )}
                  <Button
                     type="button"
                     variant="outline"
                     size="lg"
                     onClick={() =>
                        router.post(
                           cancel.url(booking.uuid),
                           {},
                           {
                              onSuccess: () =>
                                 router.visit(show.url(booking.uuid)),
                           },
                        )
                     }
                  >
                     Release this time
                  </Button>
               </div>
            </CardContent>
         </Card>
      </div>
   );
};

Checkout.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Checkout;
