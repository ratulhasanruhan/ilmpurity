import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import tutorGroupSessions from '@/routes/tutoring/tutor/group-sessions';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import ReasonDialog from '../../components/reason-dialog';
import GroupSessionForm from '../../components/group-session-form';
import { browserTimezone, formatDateTime, formatMoney } from '../../lib/format';

const GroupSessions = () => {
   const { sessions, subjects, hasProfile, currency } =
      usePage<TutorGroupSessionsProps>().props;
   const timezone = browserTimezone();
   const [creating, setCreating] = useState(false);
   const [editing, setEditing] = useState<string | null>(null);

   const post = (url: string, data: Record<string, unknown>) =>
      router.post(url, data, { preserveScroll: true });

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

            {!hasProfile && (
               <Card className="p-6 text-sm text-muted-foreground">
                  Your tutoring profile must be approved before you can run
                  group sessions.
               </Card>
            )}

            {creating && (
               <Card className="p-5">
                  <h2 className="mb-4 text-lg font-semibold">New group session</h2>
                  <GroupSessionForm
                     subjects={subjects}
                     submitLabel="Create session"
                     onSubmit={(values) => {
                        post(tutorGroupSessions.store.url(), values as Record<string, unknown>);
                        setCreating(false);
                     }}
                  />
               </Card>
            )}

            {sessions.length === 0 && !creating && (
               <Card className="p-10 text-center text-muted-foreground">
                  No group sessions yet.
               </Card>
            )}

            {sessions.map((session) => (
               <Card key={session.uuid} className="space-y-4 p-5">
                  {editing === session.uuid ? (
                     <GroupSessionForm
                        subjects={subjects}
                        initial={{
                           title: session.title,
                           starts_at: session.starts_at,
                           duration_min: session.duration_min,
                           delivery: session.delivery,
                           location: session.location ?? '',
                           min_participants: session.min_participants,
                           max_participants: session.seats_total,
                           price: session.price,
                           booking_deadline: session.booking_deadline,
                        }}
                        submitLabel="Save"
                        onSubmit={(values) => {
                           router.put(
                              tutorGroupSessions.update.url(session.uuid),
                              values as Record<string, unknown>,
                              { preserveScroll: true },
                           );
                           setEditing(null);
                        }}
                     />
                  ) : (
                     <>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                           <div>
                              <p className="flex items-center gap-2 font-medium">
                                 {session.title}
                                 <Badge variant="secondary">{session.status_label}</Badge>
                              </p>
                              <p className="text-sm text-muted-foreground">
                                 {formatDateTime(session.starts_at, timezone)} ·{' '}
                                 {session.duration_min} min ·{' '}
                                 {session.delivery === 'online'
                                    ? 'Online'
                                    : session.location ?? 'Offline'}{' '}
                                 · {formatMoney(session.price, session.currency)}/seat
                                 · deadline {formatDateTime(session.booking_deadline, timezone)}
                              </p>
                           </div>
                           <div className="flex items-center gap-2">
                              <Badge variant="outline">
                                 {session.seats_paid}/{session.seats_total} seats · min{' '}
                                 {session.min_participants}
                              </Badge>
                              {session.editable && (
                                 <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setEditing(session.uuid)}
                                 >
                                    Edit
                                 </Button>
                              )}
                              {session.cancellable && (
                                 <ReasonDialog
                                    label="Cancel"
                                    title="Cancel this session?"
                                    description="Paid seats are refunded in full."
                                    url={tutorGroupSessions.cancel.url(session.uuid)}
                                    confirmLabel="Cancel session"
                                    variant="destructive"
                                 />
                              )}
                           </div>
                        </div>
                        {session.students.length > 0 && (
                           <ul className="divide-y text-sm">
                              {session.students.map((student) => (
                                 <li
                                    key={student.uuid}
                                    className="flex items-center justify-between py-1.5"
                                 >
                                    <span>{student.name}</span>
                                    <span className="text-muted-foreground">
                                       {student.email}
                                    </span>
                                 </li>
                              ))}
                           </ul>
                        )}
                     </>
                  )}
               </Card>
            ))}
         </div>

      </>
   );
};

GroupSessions.layout = (page: React.ReactNode) => (
   <DashboardLayout>{page}</DashboardLayout>
);

export default GroupSessions;
