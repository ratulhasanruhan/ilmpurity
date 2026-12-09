import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import { refunded } from '@/routes/tutoring/admin/bookings';
import adminGroupSessions from '@/routes/tutoring/admin/group-sessions';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import GroupSessionForm from '../../components/group-session-form';
import ReasonDialog from '../../components/reason-dialog';
import { browserTimezone, formatDateTime, formatMoney } from '../../lib/format';

const GroupSessions = () => {
   const { sessions, refunds, tutors, currency } =
      usePage<AdminGroupSessionsProps>().props;
   const timezone = browserTimezone();
   const [creating, setCreating] = useState(false);

   return (
      <>
         <Head title="Group sessions" />
         <div className="max-w-4xl space-y-6 p-6">
            <div className="flex items-center justify-between">
               <h1 className="text-2xl font-bold">Group sessions</h1>
               {!creating && (
                  <Button onClick={() => setCreating(true)}>New session</Button>
               )}
            </div>

            {creating && (
               <Card className="p-5">
                  <h2 className="mb-4 text-lg font-semibold">New group session</h2>
                  <GroupSessionForm
                     subjects={[]}
                     tutors={tutors}
                     submitLabel="Create session"
                     onSubmit={(values) => {
                        router.post(
                           adminGroupSessions.store.url(),
                           values as Record<string, unknown>,
                           { preserveScroll: true },
                        );
                        setCreating(false);
                     }}
                  />
               </Card>
            )}

            <section className="space-y-3">
               <h2 className="text-lg font-semibold">Sessions</h2>
               {sessions.length === 0 && (
                  <Card className="p-6 text-center text-sm text-muted-foreground">
                     No group sessions yet.
                  </Card>
               )}
               {sessions.map((session) => (
                  <Card
                     key={session.uuid}
                     className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                     <div className="min-w-0">
                        <p className="flex items-center gap-2 font-medium">
                           {session.title}
                           <Badge variant="secondary">{session.status_label}</Badge>
                        </p>
                        <p className="text-sm text-muted-foreground">
                           {session.tutor.name} ·{' '}
                           {formatDateTime(session.starts_at, timezone)} ·{' '}
                           {session.seats_paid}/{session.seats_total} seats · min{' '}
                           {session.min_participants} ·{' '}
                           {formatMoney(session.price, session.currency)}/seat
                        </p>
                     </div>
                     {session.cancellable && (
                        <ReasonDialog
                           label="Cancel"
                           title="Cancel this session?"
                           description="Paid seats are refunded in full."
                           url={adminGroupSessions.cancel.url(session.uuid)}
                           confirmLabel="Cancel session"
                           variant="destructive"
                        />
                     )}
                  </Card>
               ))}
            </section>

            <section className="space-y-3">
               <h2 className="text-lg font-semibold">Refunds owed</h2>
               {refunds.length === 0 && (
                  <Card className="p-6 text-center text-sm text-muted-foreground">
                     Nothing waiting for a refund.
                  </Card>
               )}
               {refunds.map((refund) => (
                  <Card
                     key={refund.uuid}
                     className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                     <div className="min-w-0">
                        <p className="font-medium">
                           {refund.student}{' '}
                           <span className="text-muted-foreground">
                              ({refund.student_email})
                           </span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                           {formatMoney(refund.amount, refund.currency)} · tutor{' '}
                           {refund.tutor}
                           {refund.transaction_id
                              ? ` · txn ${refund.transaction_id}`
                              : ''}
                           {refund.cancel_reason
                              ? ` · ${refund.cancel_reason}`
                              : ''}
                        </p>
                     </div>
                     <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                           router.post(refunded.url(refund.uuid), {}, { preserveScroll: true })
                        }
                     >
                        Mark refunded
                     </Button>
                  </Card>
               ))}
            </section>
         </div>
      </>
   );
};

GroupSessions.layout = (page: React.ReactNode) => (
   <DashboardLayout>{page}</DashboardLayout>
);

export default GroupSessions;
