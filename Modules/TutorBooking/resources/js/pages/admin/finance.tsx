import Breadcrumbs from '@/components/breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import { clawback } from '@/routes/tutoring/admin/finance';
import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Pager from '../../components/pager';
import ReasonDialog from '../../components/reason-dialog';
import { formatMoney } from '../../lib/format';

const ACCOUNT_LABELS: Record<string, string> = {
   platform_escrow: 'Held in escrow',
   tax_payable: 'Tax set aside',
   tutor_available: 'Owed to tutors (released)',
   platform_commission: 'Platform commission',
   student_credit: 'Student credit',
   gateway: 'Received from gateways',
};

const Finance = () => {
   const { currency, accounts, balanced, unbalancedCount, bookings } =
      usePage<AdminFinanceProps>().props;

   return (
      <div className="space-y-6">
         <Head title="Tutoring finance" />
         <Breadcrumbs
            title="Finance"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Finance' },
            ]}
         />

         <p
            role="status"
            className={
               balanced
                  ? 'rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-900'
                  : 'rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900'
            }
         >
            {balanced
               ? 'The books balance.'
               : `The books do not balance: ${unbalancedCount} booking(s) are out. Run php artisan tutoring:reconcile for details.`}
         </p>

         <div className="grid gap-4 sm:grid-cols-3">
            {Object.keys(accounts).map((account) => (
               <Card key={account}>
                  <CardHeader>
                     <CardTitle className="text-sm text-muted-foreground">
                        {ACCOUNT_LABELS[account] ?? account}
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="text-2xl font-bold">
                     {formatMoney(Math.abs(accounts[account]), currency)}
                  </CardContent>
               </Card>
            ))}
         </div>

         <Card>
            <CardHeader>
               <CardTitle className="text-base">Paid bookings</CardTitle>
            </CardHeader>
            <CardContent>
               <ul className="divide-y text-sm">
                  {bookings.data.map((booking) => (
                     <li
                        key={booking.uuid}
                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                     >
                        <div>
                           <p className="font-medium">
                              {booking.student} → {booking.tutor}
                           </p>
                           <p className="text-muted-foreground">
                              {formatMoney(booking.price, currency)}
                              {booking.released &&
                                 ` · tutor ${formatMoney(booking.tutor_net, currency)} · fee ${formatMoney(booking.commission, currency)}`}
                           </p>
                        </div>
                        <div className="flex items-center gap-2">
                           <Badge variant="secondary">{booking.status}</Badge>
                           {booking.clawed_back && <Badge>Refunded</Badge>}
                           {booking.released && !booking.clawed_back && (
                              <ReasonDialog
                                 label="Refund"
                                 title="Refund this session"
                                 description="The student gets credit for the full amount and the tutor and platform shares are taken back. This cannot be undone."
                                 url={clawback.url(booking.uuid)}
                                 confirmLabel="Refund student"
                                 required
                                 variant="destructive"
                              />
                           )}
                        </div>
                     </li>
                  ))}
               </ul>
            </CardContent>
         </Card>

         <Pager paginator={bookings} />
      </div>
   );
};

Finance.layout = (page: ReactNode) => <DashboardLayout>{page}</DashboardLayout>;

export default Finance;
