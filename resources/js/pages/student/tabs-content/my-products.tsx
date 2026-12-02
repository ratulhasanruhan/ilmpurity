import { Link, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { Check, Download, MapPin, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn, systemCurrency } from '@/lib/utils';

const STEPS: { key: ProductOrderStatus; label: string }[] = [
   { key: 'placed', label: 'Order Placed' },
   { key: 'processing', label: 'Processing' },
   { key: 'delivered', label: 'Delivered' },
];

const productUrl = (order: ProductOrder) =>
   order.product
      ? `/products/details/${order.product.slug}/${order.product_id}`
      : '#';

const OrderTracker = ({ order }: { order: ProductOrder }) => {
   const currentIndex = STEPS.findIndex((step) => step.key === order.status);
   const canceled = order.status === 'canceled';

   return (
      <div className="mt-5">
         {canceled ? (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
               <X className="h-4 w-4" />
               This order was canceled
               {order.canceled_at &&
                  ` on ${format(new Date(order.canceled_at), 'MMM d, yyyy')}`}
            </div>
         ) : (
            <ol className="flex items-start">
               {STEPS.map((step, index) => {
                  const done = index <= currentIndex;

                  return (
                     <li
                        key={step.key}
                        className="relative flex flex-1 flex-col items-center text-center"
                     >
                        {index > 0 && (
                           <span
                              className={cn(
                                 'absolute top-4 right-1/2 h-0.5 w-full',
                                 index <= currentIndex
                                    ? 'bg-emerald-500'
                                    : 'bg-border',
                              )}
                           />
                        )}
                        <span
                           className={cn(
                              'relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold',
                              done
                                 ? 'border-emerald-500 bg-emerald-500 text-white'
                                 : 'border-border bg-background text-muted-foreground',
                           )}
                        >
                           {done ? <Check className="h-4 w-4" /> : index + 1}
                        </span>
                        <span
                           className={cn(
                              'mt-2 text-xs',
                              done ? 'font-medium' : 'text-muted-foreground',
                           )}
                        >
                           {step.label}
                        </span>
                        {step.key === 'placed' && (
                           <span className="text-[11px] text-muted-foreground">
                              {format(
                                 new Date(order.created_at),
                                 'MMM d, yyyy',
                              )}
                           </span>
                        )}
                        {step.key === 'delivered' && order.delivered_at && (
                           <span className="text-[11px] text-muted-foreground">
                              {format(
                                 new Date(order.delivered_at),
                                 'MMM d, yyyy',
                              )}
                           </span>
                        )}
                     </li>
                  );
               })}
            </ol>
         )}
      </div>
   );
};

const PhysicalOrderCard = ({ order }: { order: ProductOrder }) => {
   const { props } = usePage<StudentDashboardProps>();
   const { amount } = systemCurrency(props.system.fields['selling_currency']);

   return (
      <Card className="p-4 sm:p-6">
         <div className="flex flex-col gap-4 sm:flex-row">
            <img
               src={
                  order.product?.thumbnail || '/assets/images/blank-image.jpg'
               }
               alt={order.product?.title}
               className="h-24 w-24 shrink-0 rounded-lg object-cover"
            />

            <div className="flex-1">
               <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                     <Link
                        href={productUrl(order)}
                        className="font-semibold hover:underline"
                     >
                        {order.product?.title}
                     </Link>
                     <p className="text-sm text-muted-foreground">
                        Order {order.order_number} · Qty {order.quantity} · by{' '}
                        {order.instructor?.user?.name}
                     </p>
                  </div>
                  <div className="text-right">
                     <p className="font-semibold">
                        {amount(Number(order.total))}
                     </p>
                     <p
                        className={cn(
                           'text-xs font-medium capitalize',
                           order.payment_status === 'paid'
                              ? 'text-emerald-600'
                              : 'text-red-600',
                        )}
                     >
                        {order.payment_status}
                     </p>
                  </div>
               </div>

               <OrderTracker order={order} />
            </div>
         </div>

         <div className="mt-5 grid gap-4 border-t pt-4 text-sm sm:grid-cols-2">
            <div className="flex gap-2">
               <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
               <div>
                  <p className="font-medium">Shipping to</p>
                  {order.shipping_address ? (
                     <p className="text-muted-foreground">
                        {order.shipping_name}
                        {order.shipping_phone && ` · ${order.shipping_phone}`}
                        <br />
                        {order.shipping_address}
                        <br />
                        {[order.shipping_city, order.shipping_postal_code]
                           .filter(Boolean)
                           .join(', ')}
                     </p>
                  ) : (
                     <p className="text-muted-foreground">
                        No address recorded
                     </p>
                  )}
               </div>
            </div>

            <div className="space-y-1">
               <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{amount(Number(order.subtotal))}</span>
               </div>
               {Number(order.discount) > 0 && (
                  <div className="flex justify-between">
                     <span className="text-muted-foreground">Discount</span>
                     <span>- {amount(Number(order.discount))}</span>
                  </div>
               )}
               <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{amount(Number(order.tax))}</span>
               </div>
               {Number(order.delivery_fee) > 0 && (
                  <div className="flex justify-between">
                     <span className="text-muted-foreground">Delivery</span>
                     <span>{amount(Number(order.delivery_fee))}</span>
                  </div>
               )}
               <div className="flex justify-between border-t pt-1 font-semibold">
                  <span>Total</span>
                  <span>{amount(Number(order.total))}</span>
               </div>
            </div>
         </div>
      </Card>
   );
};

const MyProducts = () => {
   const { props } = usePage<StudentDashboardProps>();
   const { productOrders } = props;

   if (!productOrders || productOrders.length === 0) {
      return (
         <Card className="flex items-center justify-center p-6">
            <p>You have not purchased any products yet.</p>
         </Card>
      );
   }

   const physicalOrders = productOrders.filter(
      (order) => order.type === 'physical',
   );
   const digitalOrders = productOrders.filter(
      (order) => order.type !== 'physical',
   );

   return (
      <div className="space-y-8">
         {physicalOrders.length > 0 && (
            <section className="space-y-4">
               <h3 className="text-lg font-semibold">Track your orders</h3>
               {physicalOrders.map((order) => (
                  <PhysicalOrderCard key={order.id} order={order} />
               ))}
            </section>
         )}

         {digitalOrders.length > 0 && (
            <section className="space-y-4">
               <h3 className="text-lg font-semibold">Digital products</h3>
               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {digitalOrders.map((order) => (
                     <Card key={order.id} className="overflow-hidden p-0">
                        <img
                           src={
                              order.product?.thumbnail ||
                              '/assets/images/blank-image.jpg'
                           }
                           alt={order.product?.title}
                           className="h-40 w-full object-cover"
                        />
                        <div className="space-y-2 p-4">
                           <p className="font-semibold">
                              {order.product?.title}
                           </p>
                           <p className="text-sm text-muted-foreground">
                              by {order.instructor?.user?.name}
                           </p>

                           <Button asChild className="w-full">
                              <Link href={productUrl(order)}>
                                 <Download className="mr-2 h-4 w-4" />
                                 View & Download
                              </Link>
                           </Button>
                        </div>
                     </Card>
                  ))}
               </div>
            </section>
         )}
      </div>
   );
};

export default MyProducts;
