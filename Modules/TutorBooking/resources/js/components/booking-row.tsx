import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { show } from '@/routes/tutoring/bookings';
import { Link } from '@inertiajs/react';
import {
   browserTimezone,
   formatMoney,
   formatRange,
   initials,
} from '../lib/format';
import BookingStatus from './booking-status';

/**
 * One booking in a list: who, when, how much, and its status.
 */
const BookingRow = ({
   booking,
   children,
}: {
   booking: TutoringBookingSummary;
   children?: React.ReactNode;
}) => {
   const timezone = browserTimezone();

   return (
      <Card className="flex flex-wrap items-center justify-between gap-4 p-4">
         <Link
            href={show.url(booking.uuid)}
            className="flex min-w-0 flex-1 items-center gap-4"
         >
            <Avatar className="h-12 w-12">
               {booking.with.photo && (
                  <AvatarImage src={booking.with.photo} alt="" />
               )}
               <AvatarFallback>{initials(booking.with.name)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
               <p className="truncate font-medium">
                  {booking.with.name}
                  {booking.group_session && (
                     <span className="text-muted-foreground">
                        {' '}
                        · {booking.group_session.title}
                     </span>
                  )}
               </p>
               <p className="text-sm text-muted-foreground">
                  {formatRange(booking.starts_at, booking.ends_at, timezone)}
               </p>
               <p className="text-xs text-muted-foreground">
                  {[booking.subject, `${booking.duration_min} min`]
                     .filter(Boolean)
                     .join(' · ')}
               </p>
            </div>
         </Link>

         <div className="flex items-center gap-3">
            <span className="text-sm font-medium">
               {booking.price === 0
                  ? 'Free'
                  : formatMoney(booking.price, booking.currency)}
            </span>
            <BookingStatus
               status={booking.status}
               label={booking.status_label}
            />
            {children}
         </div>
      </Card>
   );
};

export default BookingRow;
