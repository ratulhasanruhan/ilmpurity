import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import checkout from '@/routes/tutoring/checkout';
import { index as tutors } from '@/routes/tutoring/tutors';
import { Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import BookingRow from '../../../components/booking-row';
import HoldCountdown from '../../../components/hold-countdown';
import { formatMoney } from '../../../lib/format';

const Section = ({
   title,
   children,
}: {
   title: string;
   children: ReactNode;
}) => (
   <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
   </section>
);

const Index = () => {
   const { credit, currency, unpaid, upcoming, past } =
      usePage<TutoringBookingsIndexProps>().props;
   const empty = unpaid.length + upcoming.length + past.length === 0;

   return (
      <div className="container max-w-4xl space-y-8 py-8">
         <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">My tutoring</h1>
            <Button asChild>
               <Link href={tutors.url()}>Find a tutor</Link>
            </Button>
         </div>

         {credit > 0 && (
            <p className="rounded-lg border bg-muted/50 p-4 text-sm">
               You have <strong>{formatMoney(credit, currency)}</strong> in
               credit from refunds. Use it when you pay for your next session.
            </p>
         )}

         {empty && (
            <Card className="p-10 text-center text-muted-foreground">
               You have not booked a session yet.
            </Card>
         )}

         {unpaid.length > 0 && (
            <Section title="Waiting for payment">
               {unpaid.map((booking) => (
                  <BookingRow key={booking.uuid} booking={booking}>
                     {booking.hold_expires_at && (
                        <span className="text-xs text-muted-foreground">
                           Held for{' '}
                           <HoldCountdown expiresAt={booking.hold_expires_at} />
                        </span>
                     )}
                     <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                           router.visit(checkout.show.url(booking.uuid))
                        }
                     >
                        Pay
                     </Button>
                  </BookingRow>
               ))}
            </Section>
         )}

         {upcoming.length > 0 && (
            <Section title="Upcoming">
               {upcoming.map((booking) => (
                  <BookingRow key={booking.uuid} booking={booking} />
               ))}
            </Section>
         )}

         {past.length > 0 && (
            <Section title="Past and cancelled">
               {past.map((booking) => (
                  <BookingRow key={booking.uuid} booking={booking} />
               ))}
            </Section>
         )}
      </div>
   );
};

Index.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Index;
