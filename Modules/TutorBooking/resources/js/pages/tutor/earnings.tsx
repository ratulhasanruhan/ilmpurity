import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import { show } from '@/routes/tutoring/bookings';
import { Head, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { browserTimezone, formatDateTime, formatMoney } from '../../lib/format';

const Earnings = () => {
   const {
      isTutor,
      currency,
      released,
      commissionPercent,
      waiting,
      recent,
      payoutsUrl,
   } = usePage<TutorEarningsProps>().props;
   const timezone = browserTimezone();

   if (!isTutor) {
      return (
         <>
            <Head title="Earnings" />
            <Card className="p-10 text-center text-muted-foreground">
               Create your tutor profile to start earning.
            </Card>
         </>
      );
   }

   const waitingTotal = waiting.reduce((sum, item) => sum + item.amount, 0);

   return (
      <div className="space-y-6">
         <Head title="Earnings" />

         <div className="grid gap-4 sm:grid-cols-2">
            <Card>
               <CardHeader>
                  <CardTitle className="text-sm text-muted-foreground">
                     Released earnings
                  </CardTitle>
               </CardHeader>
               <CardContent className="space-y-3">
                  <p className="text-3xl font-bold">
                     {formatMoney(released, currency)}
                  </p>
                  <Button asChild size="sm">
                     <Link href={payoutsUrl}>Withdraw</Link>
                  </Button>
               </CardContent>
            </Card>
            <Card>
               <CardHeader>
                  <CardTitle className="text-sm text-muted-foreground">
                     Waiting to be released
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-3xl font-bold">
                     {formatMoney(waitingTotal, currency)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                     After the platform fee of {commissionPercent}%.
                  </p>
               </CardContent>
            </Card>
         </div>

         <Card>
            <CardHeader>
               <CardTitle className="text-base">
                  Waiting to be released
               </CardTitle>
            </CardHeader>
            <CardContent>
               {waiting.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                     Nothing waiting.
                  </p>
               ) : (
                  <ul className="divide-y text-sm">
                     {waiting.map((item) => (
                        <li
                           key={item.uuid}
                           className="flex justify-between py-2"
                        >
                           <Link
                              href={show.url(item.uuid)}
                              className="hover:underline"
                           >
                              {item.student}
                           </Link>
                           <span className="text-muted-foreground">
                              {formatMoney(item.amount, currency)}
                              {item.release_at &&
                                 ` · ${formatDateTime(item.release_at, timezone)}`}
                           </span>
                        </li>
                     ))}
                  </ul>
               )}
            </CardContent>
         </Card>

         <Card>
            <CardHeader>
               <CardTitle className="text-base">Recently released</CardTitle>
            </CardHeader>
            <CardContent>
               {recent.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Nothing yet.</p>
               ) : (
                  <ul className="divide-y text-sm">
                     {recent.map((item) => (
                        <li
                           key={item.uuid}
                           className="flex justify-between py-2"
                        >
                           <span>{item.student}</span>
                           <span className="text-muted-foreground">
                              {formatMoney(item.amount, currency)} ·{' '}
                              {formatDateTime(item.released_at, timezone)}
                           </span>
                        </li>
                     ))}
                  </ul>
               )}
            </CardContent>
         </Card>
      </div>
   );
};

Earnings.layout = (page: ReactNode) => (
   <DashboardLayout>{page}</DashboardLayout>
);

export default Earnings;
