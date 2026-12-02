import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const ORDER_STATUS_STYLES: Record<ProductOrderStatus, string> = {
   placed: 'bg-blue-100 text-blue-700 border-transparent',
   processing: 'bg-amber-100 text-amber-700 border-transparent',
   delivered: 'bg-emerald-100 text-emerald-700 border-transparent',
   canceled: 'bg-red-100 text-red-700 border-transparent',
};

const PAYMENT_STATUS_STYLES: Record<ProductPaymentStatus, string> = {
   paid: 'bg-emerald-100 text-emerald-700 border-transparent',
   unpaid: 'bg-red-100 text-red-700 border-transparent',
};

export const OrderStatusBadge = ({
   status,
}: {
   status: ProductOrderStatus;
}) => (
   <Badge className={cn('capitalize', ORDER_STATUS_STYLES[status])}>
      {status}
   </Badge>
);

export const PaymentStatusBadge = ({
   status,
}: {
   status: ProductPaymentStatus;
}) => (
   <Badge className={cn('capitalize', PAYMENT_STATUS_STYLES[status])}>
      {status}
   </Badge>
);
