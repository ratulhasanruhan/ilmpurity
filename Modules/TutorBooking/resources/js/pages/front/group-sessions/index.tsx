import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import { show } from '@/routes/tutoring/group-sessions';
import { Head, Link, usePage } from '@inertiajs/react';
import { browserTimezone, formatDateTime, formatMoney, initials } from '../../../lib/format';

const Index = () => {
   const { sessions } = usePage<GroupSessionsIndexProps>().props;
   const timezone = browserTimezone();

   return (
      <>
         <Head title="Group sessions" />
         <div className="container max-w-4xl space-y-6 py-8">
            <h1 className="text-2xl font-bold">Group sessions</h1>
            {sessions.length === 0 && (
               <Card className="p-10 text-center text-muted-foreground">
                  No group sessions are open for booking right now.
               </Card>
            )}
            <div className="space-y-3">
               {sessions.map((session) => (
                  <Link key={session.uuid} href={show.url(session.uuid)}>
                     <Card className="flex flex-wrap items-center justify-between gap-4 p-5 transition-colors hover:bg-muted/40">
                        <div className="flex min-w-0 items-center gap-4">
                           <Avatar className="h-12 w-12">
                              {session.tutor.photo && (
                                 <AvatarImage src={session.tutor.photo} alt="" />
                              )}
                              <AvatarFallback>{initials(session.tutor.name)}</AvatarFallback>
                           </Avatar>
                           <div className="min-w-0">
                              <p className="truncate font-medium">{session.title}</p>
                              <p className="text-sm text-muted-foreground">
                                 {session.tutor.name}
                                 {session.subject ? ` · ${session.subject}` : ''}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                 {formatDateTime(session.starts_at, timezone)} ·{' '}
                                 {session.duration_min} min ·{' '}
                                 {session.delivery === 'online' ? 'Online' : session.location ?? 'Offline'}
                              </p>
                           </div>
                        </div>
                        <div className="flex items-center gap-3">
                           <Badge variant="secondary">
                              {session.seats_paid}/{session.seats_total} seats booked
                           </Badge>
                           <span className="text-sm font-medium">
                              {formatMoney(session.price, session.currency)}
                           </span>
                        </div>
                     </Card>
                  </Link>
               ))}
            </div>
         </div>
      </>
   );
};

Index.layout = (page: React.ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Index;
