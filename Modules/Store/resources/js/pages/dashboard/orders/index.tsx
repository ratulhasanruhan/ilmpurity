import Breadcrumbs from '@/components/breadcrumbs';
import TableFilter from '@/components/table/table-filter';
import TableFooter from '@/components/table/table-footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import DashboardLayout from '@/layouts/dashboard/layout';
import { namedRouteUrl } from '@/lib/named-route-url';
import { getQueryParams } from '@/lib/route';
import { systemCurrency } from '@/lib/utils';
import { show } from '@/routes/product-orders';
import { Link, router, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { Eye } from 'lucide-react';
import type { ReactNode } from 'react';
import {
   OrderStatusBadge,
   PaymentStatusBadge,
} from '../../../components/order-status-badge';

const FILTERS: { key: string; label: string; options: string[] }[] = [
   {
      key: 'status',
      label: 'Order status',
      options: ['placed', 'processing', 'delivered', 'canceled'],
   },
   { key: 'payment_status', label: 'Payment', options: ['paid', 'unpaid'] },
   { key: 'type', label: 'Type', options: ['physical', 'digital'] },
];

const OrderFilters = () => {
   const page = usePage<SharedData>();
   const urlParams = getQueryParams(page.url);

   const apply = (key: string, value: string) => {
      const params: Record<string, string> = { ...urlParams, [key]: value };

      if (value === 'all') {
         delete params[key];
      }

      router.get(
         namedRouteUrl('product-orders.index', params),
         {},
         {
            preserveState: true,
            preserveScroll: true,
         },
      );
   };

   return (
      <div className="flex flex-wrap gap-2">
         {FILTERS.map((filter) => (
            <Select
               key={filter.key}
               value={urlParams[filter.key] || 'all'}
               onValueChange={(value) => apply(filter.key, value)}
            >
               <SelectTrigger className="h-9 w-40 capitalize">
                  <SelectValue placeholder={filter.label} />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="all">{filter.label}: All</SelectItem>
                  {filter.options.map((option) => (
                     <SelectItem
                        key={option}
                        value={option}
                        className="capitalize"
                     >
                        {option}
                     </SelectItem>
                  ))}
               </SelectContent>
            </Select>
         ))}
      </div>
   );
};

const OrdersIndex = ({ orders }: ProductOrdersIndexProps) => {
   const { props } = usePage<SharedData>();
   const { amount } = systemCurrency(props.system.fields['selling_currency']);

   return (
      <>
         <Breadcrumbs
            title="Orders"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Orders' },
            ]}
            className="mb-4"
         />

         <Card>
            <TableFilter
               data={orders}
               title="Orders"
               globalSearch={true}
               filterKey="product_orders"
               tablePageSizes={[10, 15, 20, 25]}
               routeName="product-orders.index"
               component={<OrderFilters />}
            />

            <Table className="border-y border-border">
               <TableHeader>
                  <TableRow>
                     <TableHead className="pl-4">Order</TableHead>
                     <TableHead>Customer</TableHead>
                     <TableHead>Product</TableHead>
                     <TableHead className="text-center">Type</TableHead>
                     <TableHead className="text-center">Total</TableHead>
                     <TableHead className="text-center">Payment</TableHead>
                     <TableHead className="text-center">Status</TableHead>
                     <TableHead className="text-center">Date</TableHead>
                     <TableHead className="pr-4 text-end">Actions</TableHead>
                  </TableRow>
               </TableHeader>

               <TableBody>
                  {orders.data.length > 0 ? (
                     orders.data.map((order) => (
                        <TableRow key={order.id}>
                           <TableCell className="pl-4 font-medium">
                              {order.order_number}
                           </TableCell>
                           <TableCell>
                              <p className="font-medium">{order.user?.name}</p>
                              <p className="text-xs text-muted-foreground">
                                 {order.user?.email}
                              </p>
                           </TableCell>
                           <TableCell>
                              {order.product?.title}
                              {order.quantity > 1 && (
                                 <span className="text-muted-foreground">
                                    {' '}
                                    × {order.quantity}
                                 </span>
                              )}
                           </TableCell>
                           <TableCell className="text-center capitalize">
                              {order.type}
                           </TableCell>
                           <TableCell className="text-center font-semibold">
                              {amount(Number(order.total))}
                           </TableCell>
                           <TableCell className="text-center">
                              <PaymentStatusBadge
                                 status={order.payment_status}
                              />
                           </TableCell>
                           <TableCell className="text-center">
                              <OrderStatusBadge status={order.status} />
                           </TableCell>
                           <TableCell className="text-center">
                              {format(
                                 new Date(order.created_at),
                                 'MMM d, yyyy',
                              )}
                           </TableCell>
                           <TableCell className="pr-4 text-end">
                              <Button asChild size="sm" variant="outline">
                                 <Link href={show({ order: order.id })}>
                                    <Eye className="mr-1.5 h-3.5 w-3.5" />
                                    View
                                 </Link>
                              </Button>
                           </TableCell>
                        </TableRow>
                     ))
                  ) : (
                     <TableRow>
                        <TableCell colSpan={9} className="h-24 text-center">
                           No orders found
                        </TableCell>
                     </TableRow>
                  )}
               </TableBody>
            </Table>

            <TableFooter
               className="p-0 py-5 sm:p-7"
               routeName="product-orders.index"
               paginationInfo={orders}
               paginationKey="product_orders"
            />
         </Card>
      </>
   );
};

OrdersIndex.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default OrdersIndex;
