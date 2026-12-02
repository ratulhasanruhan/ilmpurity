import Breadcrumbs from '@/components/breadcrumbs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import {
   ledger,
   bookings as bookingsReport,
} from '@/routes/tutoring/admin/reports';
import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import {
   browserTimezone,
   formatDateTime,
   formatMoney,
   plural,
} from '../../lib/format';

const Stat = ({
   label,
   value,
   note,
}: {
   label: string;
   value: ReactNode;
   note?: string;
}) => (
   <Card>
      <CardHeader>
         <CardTitle className="text-sm text-muted-foreground">
            {label}
         </CardTitle>
      </CardHeader>
      <CardContent>
         <p className="text-2xl font-bold">{value}</p>
         {note && <p className="text-xs text-muted-foreground">{note}</p>}
      </CardContent>
   </Card>
);

const percent = (part: number, whole: number) =>
   whole === 0 ? '–' : `${Math.round((part / whole) * 100)}%`;

const Health = ({ ok, label }: { ok: boolean; label: string }) => (
   <li className="flex items-center gap-2">
      <span
         aria-hidden
         className={`h-2.5 w-2.5 rounded-full ${ok ? 'bg-green-500' : 'bg-red-500'}`}
      />
      {label}: <strong>{ok ? 'OK' : 'Needs attention'}</strong>
   </li>
);

const Dashboard = () => {
   const { days, currency, tutors, funnel, money, rating, health } =
      usePage<AdminDashboardProps>().props;
   const timezone = browserTimezone();

   return (
      <div className="space-y-6">
         <Head title="Tutoring overview" />
         <Breadcrumbs
            title="Tutoring overview"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Overview' },
            ]}
         />

         <h2 className="text-lg font-semibold">Last {days} days</h2>
         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Sessions started" value={funnel.started} />
            <Stat
               label="Paid"
               value={funnel.paid}
               note={`${percent(funnel.paid, funnel.started)} of started`}
            />
            <Stat
               label="Completed"
               value={funnel.completed}
               note={`${percent(funnel.completed, funnel.paid)} of paid`}
            />
            <Stat label="Paid then cancelled" value={funnel.cancelled} />
            <Stat
               label="Booking volume"
               value={formatMoney(money.volume, currency)}
            />
            <Stat
               label="Platform commission"
               value={formatMoney(money.commission, currency)}
            />
            <Stat
               label="Average rating"
               value={rating.count > 0 ? rating.average.toFixed(2) : '–'}
               note={plural(rating.count, 'review')}
            />
            <Stat
               label="Tutors"
               value={tutors.approved}
               note={`${tutors.pending} waiting for approval · ${tutors.suspended} suspended`}
            />
         </div>

         <Card>
            <CardHeader>
               <CardTitle className="text-base">Health</CardTitle>
            </CardHeader>
            <CardContent>
               <ul className="space-y-2 text-sm">
                  <Health ok={health.booksBalance} label="Money books" />
                  <li className="text-muted-foreground">
                     Last background run:{' '}
                     {health.lastTick
                        ? `${formatDateTime(health.lastTick.ran_at, timezone)} (${health.lastTick.source})`
                        : 'never'}
                  </li>
               </ul>
            </CardContent>
         </Card>

         <Card>
            <CardHeader>
               <CardTitle className="text-base">
                  Export (last 30 days)
               </CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4 text-sm">
               <a className="underline" href={bookingsReport.url()}>
                  Bookings (CSV)
               </a>
               <a className="underline" href={ledger.url()}>
                  Ledger (CSV)
               </a>
            </CardContent>
         </Card>
      </div>
   );
};

Dashboard.layout = (page: ReactNode) => (
   <DashboardLayout>{page}</DashboardLayout>
);

export default Dashboard;
