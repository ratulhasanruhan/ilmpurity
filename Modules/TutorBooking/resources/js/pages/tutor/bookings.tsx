import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import { accept, decline } from '@/routes/tutoring/bookings';
import { Head, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import BookingRow from '../../components/booking-row';
import ReasonDialog from '../../components/reason-dialog';

const Section = ({
   title,
   empty,
   children,
}: {
   title: string;
   empty: string | null;
   children: ReactNode;
}) => (
   <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {empty ? (
         <Card className="p-6 text-center text-sm text-muted-foreground">
            {empty}
         </Card>
      ) : (
         children
      )}
   </section>
);

const Bookings = () => {
   const { isTutor, requests, upcoming, past } =
      usePage<TutorBookingsPageProps>().props;

   if (!isTutor) {
      return (
         <>
            <Head title="Bookings" />
            <Card className="p-10 text-center text-muted-foreground">
               Create your tutor profile to start receiving bookings.
            </Card>
         </>
      );
   }

   return (
      <div className="space-y-8">
         <Head title="Bookings" />

         <Section
            title="Requests waiting for you"
            empty={requests.length === 0 ? 'No requests right now.' : null}
         >
            {requests.map((booking) => (
               <BookingRow key={booking.uuid} booking={booking}>
                  <Button
                     type="button"
                     size="sm"
                     onClick={() =>
                        router.post(
                           accept.url(booking.uuid),
                           {},
                           { preserveScroll: true },
                        )
                     }
                  >
                     Accept
                  </Button>
                  <ReasonDialog
                     label="Decline"
                     title="Decline this request"
                     description="The student is refunded in full."
                     url={decline.url(booking.uuid)}
                     confirmLabel="Decline request"
                     required
                  />
               </BookingRow>
            ))}
         </Section>

         <Section
            title="Upcoming"
            empty={upcoming.length === 0 ? 'No upcoming sessions.' : null}
         >
            {upcoming.map((booking) => (
               <BookingRow key={booking.uuid} booking={booking} />
            ))}
         </Section>

         <Section
            title="Past and cancelled"
            empty={past.length === 0 ? 'Nothing here yet.' : null}
         >
            {past.map((booking) => (
               <BookingRow key={booking.uuid} booking={booking} />
            ))}
         </Section>
      </div>
   );
};

Bookings.layout = (page: ReactNode) => (
   <DashboardLayout>{page}</DashboardLayout>
);

export default Bookings;
