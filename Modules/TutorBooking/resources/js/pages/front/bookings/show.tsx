import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import { accept, cancel, join } from '@/routes/tutoring/bookings';
import { decline } from '@/routes/tutoring/bookings';
import { reschedule as rescheduleRoute } from '@/routes/tutoring/bookings';
import checkout from '@/routes/tutoring/checkout';
import { respond } from '@/routes/tutoring/reschedules';
import { Head, Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import BookingStatus from '../../../components/booking-status';
import ReasonDialog from '../../../components/reason-dialog';
import RecordingPanel from '../../../components/recording-panel';
import RescheduleDialog from '../../../components/reschedule-dialog';
import ReviewPanel from '../../../components/review-panel';
import {
   browserTimezone,
   calendarLinks,
   formatDateTime,
   formatMoney,
   formatRange,
} from '../../../lib/format';

const Show = () => {
   const {
      booking,
      notes,
      cancelReason,
      cancelledBy,
      refundPercent,
      can,
      refundIfCancelled,
      reschedule,
      timeline,
      calendarUrl,
      room,
      review,
      recording,
   } = usePage<TutoringBookingShowProps>().props;
   const timezone = browserTimezone();
   const isTutor = booking.role === 'tutor';
   const live =
      booking.status === 'confirmed' || booking.status === 'pending_approval';
   const links = calendarLinks(
      `Tutoring session with ${booking.with.name}`,
      booking.starts_at,
      booking.ends_at,
      booking.subject ?? 'Tutoring session',
   );

   return (
      <div className="container max-w-3xl space-y-6 py-8">
         <Head title="Booking" />

         <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold">
               Session with {booking.with.name}
            </h1>
            <BookingStatus
               status={booking.status}
               label={booking.status_label}
            />
         </div>

         {reschedule && can.answerReschedule && (
            <Card className="border-blue-300 bg-blue-50">
               <CardContent className="space-y-3 pt-6 text-sm">
                  <p className="font-medium">
                     {booking.with.name} asked to move this session to{' '}
                     {formatRange(
                        reschedule.new_starts_at,
                        reschedule.new_ends_at,
                        timezone,
                     )}
                     .
                  </p>
                  {reschedule.reason && <p>“{reschedule.reason}”</p>}
                  <p className="text-muted-foreground">
                     Answer by {formatDateTime(reschedule.expires_at, timezone)}
                     .
                  </p>
                  <div className="flex gap-2">
                     <Button
                        type="button"
                        onClick={() =>
                           router.post(respond.url(reschedule.id), {
                              accept: true,
                           })
                        }
                     >
                        Accept new time
                     </Button>
                     <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                           router.post(respond.url(reschedule.id), {
                              accept: false,
                           })
                        }
                     >
                        Keep original time
                     </Button>
                  </div>
               </CardContent>
            </Card>
         )}

         {reschedule && !can.answerReschedule && (
            <p className="rounded-lg border p-4 text-sm text-muted-foreground">
               Waiting for the student to answer your proposal to move this
               session to{' '}
               {formatRange(
                  reschedule.new_starts_at,
                  reschedule.new_ends_at,
                  timezone,
               )}
               .
            </p>
         )}

         <Card>
            <CardHeader>
               <CardTitle className="text-base">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
               <p className="font-medium">
                  {formatRange(booking.starts_at, booking.ends_at, timezone)}
               </p>
               <p className="text-muted-foreground">
                  {[booking.subject, `${booking.duration_min} minutes`]
                     .filter(Boolean)
                     .join(' · ')}{' '}
                  · times shown in {timezone}
               </p>
               <p>
                  {booking.price === 0
                     ? 'Free'
                     : formatMoney(booking.price, booking.currency)}
                  {booking.is_trial && ' · trial price'}
                  {booking.is_free_first && ' · first session free'}
               </p>
               {notes && (
                  <p>
                     <span className="font-medium">Notes: </span>
                     {notes}
                  </p>
               )}
               {booking.status === 'pending_approval' && booking.respond_by && (
                  <p className="text-muted-foreground">
                     {isTutor
                        ? `Answer by ${formatDateTime(booking.respond_by, timezone)} or the request is declined automatically.`
                        : `The tutor has until ${formatDateTime(booking.respond_by, timezone)} to confirm. You are refunded in full otherwise.`}
                  </p>
               )}
               {booking.status === 'cancelled' && (
                  <p className="text-muted-foreground">
                     Cancelled{cancelledBy ? ` by the ${cancelledBy}` : ''}
                     {cancelReason ? `: ${cancelReason}` : '.'}
                     {refundPercent !== null &&
                        !isTutor &&
                        ` Refund: ${refundPercent}%.`}
                  </p>
               )}
            </CardContent>
         </Card>

         <div className="flex flex-wrap gap-2">
            {can.pay && (
               <Button asChild>
                  <Link href={checkout.show.url(booking.uuid)}>
                     Continue to payment
                  </Link>
               </Button>
            )}

            {can.join &&
               (room.isOpen ? (
                  <Button asChild>
                     <a href={join.url(booking.uuid)}>Join session</a>
                  </Button>
               ) : (
                  <Button type="button" disabled>
                     Room opens {formatDateTime(room.opensAt, timezone)}
                  </Button>
               ))}

            {can.respond && (
               <>
                  <Button
                     type="button"
                     onClick={() => router.post(accept.url(booking.uuid))}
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
               </>
            )}

            {can.reschedule && (
               <RescheduleDialog url={rescheduleRoute.url(booking.uuid)} />
            )}

            {can.cancel && (
               <ReasonDialog
                  label="Cancel session"
                  title="Cancel this session?"
                  description={
                     isTutor
                        ? 'The student is refunded in full.'
                        : refundIfCancelled !== null
                          ? `Cancelling now refunds ${refundIfCancelled}% of what you paid.`
                          : 'This releases the time.'
                  }
                  url={cancel.url(booking.uuid)}
                  confirmLabel="Cancel session"
                  variant="destructive"
               />
            )}
         </div>

         <RecordingPanel bookingUuid={booking.uuid} recording={recording} />

         <ReviewPanel
            bookingUuid={booking.uuid}
            canReview={can.review}
            review={review}
         />

         {live && (
            <Card>
               <CardHeader>
                  <CardTitle className="text-base">Add to calendar</CardTitle>
               </CardHeader>
               <CardContent className="flex flex-wrap gap-3 text-sm">
                  <a className="underline" href={calendarUrl}>
                     Download .ics
                  </a>
                  <a
                     className="underline"
                     href={links.google}
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                     Google Calendar
                  </a>
                  <a
                     className="underline"
                     href={links.outlook}
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                     Outlook
                  </a>
               </CardContent>
            </Card>
         )}

         <Card>
            <CardHeader>
               <CardTitle className="text-base">History</CardTitle>
            </CardHeader>
            <CardContent>
               <ol className="space-y-2 text-sm">
                  {timeline.map((entry, index) => (
                     <li key={index} className="flex justify-between gap-4">
                        <span>
                           {entry.status}
                           {entry.reason && (
                              <span className="text-muted-foreground">
                                 {' '}
                                 · {entry.reason}
                              </span>
                           )}
                        </span>
                        <span className="text-muted-foreground">
                           {formatDateTime(entry.at, timezone)}
                        </span>
                     </li>
                  ))}
               </ol>
            </CardContent>
         </Card>
      </div>
   );
};

Show.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Show;
