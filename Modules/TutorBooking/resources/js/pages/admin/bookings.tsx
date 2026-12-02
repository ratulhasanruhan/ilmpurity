import Breadcrumbs from '@/components/breadcrumbs';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/layouts/dashboard/layout';
import { cancel, index } from '@/routes/tutoring/admin/bookings';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import BookingStatus from '../../components/booking-status';
import Pager from '../../components/pager';
import ReasonDialog from '../../components/reason-dialog';
import { browserTimezone, formatDateTime, formatMoney } from '../../lib/format';

const Bookings = () => {
   const { bookings, filters, statuses } = usePage<AdminBookingsProps>().props;
   const timezone = browserTimezone();
   const [query, setQuery] = useState(filters.q ?? '');
   const [status, setStatus] = useState(filters.status ?? '');

   const apply = (event: FormEvent) => {
      event.preventDefault();
      router.get(
         index.url(),
         { q: query || undefined, status: status || undefined },
         { preserveState: true },
      );
   };

   return (
      <div className="space-y-6">
         <Head title="All bookings" />
         <Breadcrumbs
            title="All bookings"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'All bookings' },
            ]}
         />

         <form onSubmit={apply} className="flex flex-wrap gap-2">
            <Input
               className="max-w-xs"
               placeholder="Student or tutor name"
               aria-label="Search by name"
               value={query}
               onChange={(event) => setQuery(event.target.value)}
            />
            <select
               aria-label="Status"
               className="rounded-md border bg-background px-3 text-sm"
               value={status}
               onChange={(event) => setStatus(event.target.value)}
            >
               <option value="">Any status</option>
               {statuses.map((item) => (
                  <option key={item.value} value={item.value}>
                     {item.label}
                  </option>
               ))}
            </select>
            <Button type="submit">Filter</Button>
         </form>

         {bookings.data.length === 0 && (
            <Card className="p-10 text-center text-muted-foreground">
               No bookings match.
            </Card>
         )}

         {bookings.data.map((booking) => (
            <Card
               key={booking.uuid}
               className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm"
            >
               <div>
                  <p className="font-medium">
                     {booking.student} → {booking.tutor}
                  </p>
                  <p className="text-muted-foreground">
                     {formatDateTime(booking.starts_at, timezone)} ·{' '}
                     {booking.duration_min} min ·{' '}
                     {booking.price === 0
                        ? 'Free'
                        : formatMoney(booking.price, booking.currency)}
                  </p>
               </div>
               <div className="flex items-center gap-2">
                  <BookingStatus
                     status={booking.status}
                     label={booking.status_label}
                  />
                  {booking.can_cancel && (
                     <ReasonDialog
                        label="Cancel"
                        title="Cancel this booking"
                        description="The student is refunded in full."
                        url={cancel.url(booking.uuid)}
                        confirmLabel="Cancel booking"
                        variant="destructive"
                     />
                  )}
               </div>
            </Card>
         ))}

         <Pager paginator={bookings} />
      </div>
   );
};

Bookings.layout = (page: ReactNode) => (
   <DashboardLayout>{page}</DashboardLayout>
);

export default Bookings;
