import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import { book } from '@/routes/tutoring/group-sessions';
import checkout from '@/routes/tutoring/checkout';
import { show as tutorShow } from '@/routes/tutoring/tutors';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { browserTimezone, formatDateTime, formatMoney, initials } from '../../../lib/format';

const Show = () => {
   const { session } = usePage<GroupSessionShowProps>().props;
   const timezone = browserTimezone();
   const deadlinePassed = new Date(session.booking_deadline) <= new Date();

   return (
      <>
         <Head title={`${session.title} · Group session`} />
         <div className="container max-w-3xl space-y-6 py-8">
            <Card>
               <CardHeader>
                  <CardTitle className="flex items-center justify-between gap-4 text-xl">
                     <span>{session.title}</span>
                     <Badge
                        variant={
                           session.status === 'cancelled'
                              ? 'destructive'
                              : session.status === 'open'
                                ? 'secondary'
                                : 'default'
                        }
                     >
                        {session.status_label}
                     </Badge>
                  </CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                  <Link
                     href={tutorShow.url(session.tutor.slug)}
                     className="flex items-center gap-3"
                  >
                     <Avatar className="h-10 w-10">
                        {session.tutor.photo && (
                           <AvatarImage src={session.tutor.photo} alt="" />
                        )}
                        <AvatarFallback>{initials(session.tutor.name)}</AvatarFallback>
                     </Avatar>
                     <span className="font-medium">{session.tutor.name}</span>
                  </Link>

                  <dl className="grid gap-2 text-sm sm:grid-cols-2">
                     <div>
                        <dt className="text-muted-foreground">When</dt>
                        <dd>
                           {formatDateTime(session.starts_at, timezone)} ·{' '}
                           {session.duration_min} min
                        </dd>
                     </div>
                     <div>
                        <dt className="text-muted-foreground">Where</dt>
                        <dd>
                           {session.delivery === 'online'
                              ? 'Online'
                              : session.location ?? 'Offline'}
                        </dd>
                     </div>
                     <div>
                        <dt className="text-muted-foreground">Seats</dt>
                        <dd>
                           {session.seats_paid}/{session.seats_total} booked
                           {session.seats_left === 0 && ' — full'}
                        </dd>
                     </div>
                     <div>
                        <dt className="text-muted-foreground">Minimum to run</dt>
                        <dd>{session.min_participants} participants</dd>
                     </div>
                     <div>
                        <dt className="text-muted-foreground">Per student</dt>
                        <dd className="font-medium">
                           {formatMoney(session.price, session.currency)}
                        </dd>
                     </div>
                     <div>
                        <dt className="text-muted-foreground">Booking closes</dt>
                        <dd>{formatDateTime(session.booking_deadline, timezone)}</dd>
                     </div>
                  </dl>

                  {session.description && (
                     <p className="text-sm text-muted-foreground">
                        {session.description}
                     </p>
                  )}

                  {session.status === 'cancelled' && session.cancel_reason && (
                     <p className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm">
                        Cancelled — {session.cancel_reason}
                     </p>
                  )}

                  {session.status === 'open' && !deadlinePassed && (
                     <p className="text-sm text-muted-foreground">
                        Runs once {session.min_participants} seats are paid;
                        otherwise cancelled with a full refund.
                     </p>
                  )}

                  <div className="flex items-center gap-3 pt-2">
                     {session.my_booking_uuid ? (
                        <Button
                           onClick={() =>
                              router.visit(checkout.show.url(session.my_booking_uuid!))
                           }
                        >
                           View my booking
                        </Button>
                     ) : (
                        <Button
                           disabled={!session.bookable}
                           onClick={() => router.post(book.url(session.uuid))}
                        >
                           Book a seat · {formatMoney(session.price, session.currency)}
                        </Button>
                     )}
                  </div>
               </CardContent>
            </Card>
         </div>
      </>
   );
};

Show.layout = (page: React.ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Show;
