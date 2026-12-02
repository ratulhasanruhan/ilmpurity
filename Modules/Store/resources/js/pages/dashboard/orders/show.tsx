import Breadcrumbs from '@/components/breadcrumbs';
import LoadingButton from '@/components/loading-button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import DashboardLayout from '@/layouts/dashboard/layout';
import { systemCurrency } from '@/lib/utils';
import { index, status as updateStatus } from '@/routes/product-orders';
import { useForm, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import type { ReactNode } from 'react';
import {
   OrderStatusBadge,
   PaymentStatusBadge,
} from '../../../components/order-status-badge';

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
   <div className="flex justify-between gap-4 py-1.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{children}</span>
   </div>
);

const OrderShow = ({ order, nextStatuses }: ProductOrderShowProps) => {
   const { props } = usePage<SharedData>();
   const { amount } = systemCurrency(props.system.fields['selling_currency']);

   const { data, setData, put, processing } = useForm({
      status: order.status as string,
      mark_as_paid: false,
   });

   const canManage =
      nextStatuses.length > 0 || order.payment_status === 'unpaid';

   return (
      <>
         <Breadcrumbs
            title={`Order ${order.order_number}`}
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Orders', href: index.url() },
               { title: order.order_number },
            ]}
            className="mb-4"
         />

         <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
               <Card className="p-4 sm:p-6">
                  <h3 className="mb-3 font-semibold">Order Summary</h3>
                  <div className="mb-4 flex items-center gap-3">
                     <img
                        src={
                           order.product?.thumbnail ||
                           '/assets/images/blank-image.jpg'
                        }
                        alt={order.product?.title}
                        className="h-14 w-14 rounded-md object-cover"
                     />
                     <div>
                        <p className="font-medium">{order.product?.title}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                           {order.type} product · Qty {order.quantity}
                        </p>
                     </div>
                  </div>

                  <Row label="Unit price">
                     {amount(Number(order.unit_price))}
                  </Row>
                  <Row label="Subtotal">{amount(Number(order.subtotal))}</Row>
                  {Number(order.discount) > 0 && (
                     <Row
                        label={`Discount${order.coupon_code ? ` (${order.coupon_code})` : ''}`}
                     >
                        - {amount(Number(order.discount))}
                     </Row>
                  )}
                  <Row label="Tax">{amount(Number(order.tax))}</Row>
                  {Number(order.delivery_fee) > 0 && (
                     <Row label="Delivery fee">
                        {amount(Number(order.delivery_fee))}
                     </Row>
                  )}
                  <div className="mt-2 border-t pt-2">
                     <Row label="Total paid">{amount(Number(order.total))}</Row>
                  </div>
               </Card>

               {order.type === 'physical' && (
                  <Card className="p-4 sm:p-6">
                     <h3 className="mb-3 font-semibold">Shipping Address</h3>
                     {order.shipping_address ? (
                        <div className="space-y-0.5 text-sm">
                           <p className="font-medium">{order.shipping_name}</p>
                           <p>{order.shipping_phone}</p>
                           <p className="whitespace-pre-line">
                              {order.shipping_address}
                           </p>
                           <p>
                              {[order.shipping_city, order.shipping_postal_code]
                                 .filter(Boolean)
                                 .join(', ')}
                           </p>
                        </div>
                     ) : (
                        <p className="text-sm text-muted-foreground">
                           No shipping address was recorded for this order.
                        </p>
                     )}
                  </Card>
               )}
            </div>

            <div className="space-y-6">
               <Card className="p-4 sm:p-6">
                  <h3 className="mb-3 font-semibold">Status</h3>
                  <Row label="Order">
                     <OrderStatusBadge status={order.status} />
                  </Row>
                  <Row label="Payment">
                     <PaymentStatusBadge status={order.payment_status} />
                  </Row>
                  <Row label="Placed">
                     {format(new Date(order.created_at), 'MMM d, yyyy h:mm a')}
                  </Row>
                  {order.delivered_at && (
                     <Row label="Delivered">
                        {format(new Date(order.delivered_at), 'MMM d, yyyy')}
                     </Row>
                  )}
                  {order.canceled_at && (
                     <Row label="Canceled">
                        {format(new Date(order.canceled_at), 'MMM d, yyyy')}
                     </Row>
                  )}
               </Card>

               <Card className="p-4 sm:p-6">
                  <h3 className="mb-3 font-semibold">Customer</h3>
                  <Row label="Name">{order.user?.name}</Row>
                  <Row label="Email">{order.user?.email}</Row>
                  {order.payment_history && (
                     <>
                        <Row label="Payment method">
                           <span className="capitalize">
                              {order.payment_history.payment_type}
                           </span>
                        </Row>
                        <Row label="Transaction">
                           {order.payment_history.transaction_id}
                        </Row>
                     </>
                  )}
               </Card>

               <Card className="p-4 sm:p-6">
                  <h3 className="mb-3 font-semibold">Manage Order</h3>
                  {canManage ? (
                     <form
                        className="space-y-4"
                        onSubmit={(e) => {
                           e.preventDefault();
                           put(updateStatus.url({ order: order.id }), {
                              preserveScroll: true,
                           });
                        }}
                     >
                        {nextStatuses.length > 0 && (
                           <div>
                              <Label>Status</Label>
                              <Select
                                 value={data.status}
                                 onValueChange={(value) =>
                                    setData('status', value)
                                 }
                              >
                                 <SelectTrigger className="capitalize">
                                    <SelectValue />
                                 </SelectTrigger>
                                 <SelectContent>
                                    {[order.status, ...nextStatuses].map(
                                       (status) => (
                                          <SelectItem
                                             key={status}
                                             value={status}
                                             className="capitalize"
                                          >
                                             {status}
                                          </SelectItem>
                                       ),
                                    )}
                                 </SelectContent>
                              </Select>
                           </div>
                        )}

                        {order.payment_status === 'unpaid' && (
                           <div className="flex items-center space-x-2">
                              <Checkbox
                                 id="mark_as_paid"
                                 checked={data.mark_as_paid}
                                 onCheckedChange={(checked) =>
                                    setData('mark_as_paid', checked as boolean)
                                 }
                              />
                              <Label htmlFor="mark_as_paid" className="mb-0">
                                 Mark payment as received
                              </Label>
                           </div>
                        )}

                        <LoadingButton loading={processing} className="w-full">
                           Save
                        </LoadingButton>
                     </form>
                  ) : (
                     <p className="text-sm text-muted-foreground">
                        This order is {order.status} and can no longer be
                        changed.
                     </p>
                  )}
               </Card>
            </div>
         </div>
      </>
   );
};

OrderShow.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default OrderShow;
