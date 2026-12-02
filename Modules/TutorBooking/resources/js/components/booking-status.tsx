import { cn } from '@/lib/utils';

const TONE: Record<TutoringBookingSummary['status'], string> = {
   held: 'bg-yellow-100 text-yellow-900',
   pending_approval: 'bg-blue-100 text-blue-900',
   confirmed: 'bg-green-100 text-green-900',
   completed: 'bg-muted text-muted-foreground',
   cancelled: 'bg-red-100 text-red-900',
};

const BookingStatus = ({
   status,
   label,
}: {
   status: TutoringBookingSummary['status'];
   label: string;
}) => (
   <span
      className={cn(
         'rounded-full px-2.5 py-0.5 text-xs font-medium',
         TONE[status],
      )}
   >
      {label}
   </span>
);

export default BookingStatus;
