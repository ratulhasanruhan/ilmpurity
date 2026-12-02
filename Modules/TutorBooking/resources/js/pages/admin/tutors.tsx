import Breadcrumbs from '@/components/breadcrumbs';
import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import DashboardLayout from '@/layouts/dashboard/layout';
import {
   approve,
   feature,
   index,
   reinstate,
   reject,
   suspend,
   verify,
} from '@/routes/tutoring/admin/tutors';
import { show } from '@/routes/tutoring/tutors';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import ConfirmButton from '../../components/confirm-button';
import Pager from '../../components/pager';
import { formatMoney } from '../../lib/format';

const STATUSES = ['pending', 'approved', 'suspended', 'rejected', 'draft'];

const STATUS_TONE: Record<AdminTutorRow['status'], string> = {
   draft: 'bg-muted text-muted-foreground',
   pending: 'bg-yellow-100 text-yellow-900',
   approved: 'bg-green-100 text-green-900',
   rejected: 'bg-red-100 text-red-900',
   suspended: 'bg-orange-100 text-orange-900',
};

const RejectDialog = ({
   tutor,
   onClose,
}: {
   tutor: AdminTutorRow;
   onClose: () => void;
}) => {
   const form = useForm({ reason: '' });

   const submit = (event: FormEvent) => {
      event.preventDefault();
      form.post(reject.url(tutor.id), {
         preserveScroll: true,
         onSuccess: onClose,
      });
   };

   return (
      <Dialog open onOpenChange={(open) => !open && onClose()}>
         <DialogContent>
            <DialogHeader>
               <DialogTitle>Reject {tutor.name}?</DialogTitle>
               <DialogDescription>
                  The tutor receives your reason and can fix the profile and
                  apply again.
               </DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-4">
               <div className="space-y-1.5">
                  <Label htmlFor="reject-reason">Reason</Label>
                  <Textarea
                     id="reject-reason"
                     rows={4}
                     value={form.data.reason}
                     onChange={(event) =>
                        form.setData('reason', event.target.value)
                     }
                  />
                  <InputError message={form.errors.reason} />
               </div>
               <LoadingButton
                  type="submit"
                  variant="destructive"
                  loading={form.processing}
                  disabled={form.processing}
               >
                  Reject application
               </LoadingButton>
            </form>
         </DialogContent>
      </Dialog>
   );
};

const Tutors = () => {
   const { tutors, counts, filter } = usePage<AdminTutorsPageProps>().props;
   const [rejecting, setRejecting] = useState<AdminTutorRow | null>(null);
   const [search, setSearch] = useState(filter.search);

   const go = (query: Record<string, string>) =>
      router.get(index.url({ query }), {}, { preserveState: true });

   const act = (url: string) => router.post(url, {}, { preserveScroll: true });

   const put = (url: string, data: Record<string, boolean>) =>
      router.put(url, data, { preserveScroll: true });

   return (
      <>
         <Breadcrumbs
            title="Tutors"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Tutors' },
            ]}
            className="mb-4"
         />

         <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
               <Link
                  href={index.url()}
                  className={`rounded-md border px-3 py-1.5 text-sm ${!filter.status ? 'bg-primary text-primary-foreground' : ''}`}
               >
                  All
               </Link>
               {STATUSES.map((status) => (
                  <Button
                     key={status}
                     type="button"
                     size="sm"
                     variant={filter.status === status ? 'default' : 'outline'}
                     className="capitalize"
                     onClick={() =>
                        go({
                           status,
                           ...(filter.search ? { search: filter.search } : {}),
                        })
                     }
                  >
                     {status} ({counts[status] ?? 0})
                  </Button>
               ))}
            </div>

            <form
               onSubmit={(event) => {
                  event.preventDefault();
                  go({
                     ...(filter.status ? { status: filter.status } : {}),
                     ...(search ? { search } : {}),
                  });
               }}
            >
               <Input
                  type="search"
                  placeholder="Search name or email"
                  aria-label="Search tutors"
                  className="w-64"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
               />
            </form>
         </div>

         {tutors.data.length === 0 ? (
            <Card className="p-10 text-center text-muted-foreground">
               No tutors here yet.
            </Card>
         ) : (
            <div className="space-y-3">
               {tutors.data.map((tutor) => (
                  <Card key={tutor.id} className="space-y-3 p-4">
                     <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                           <p className="flex items-center gap-2 font-medium">
                              {tutor.name}
                              {tutor.verified && (
                                 <BadgeCheck
                                    className="h-4 w-4 text-primary"
                                    aria-label="Verified"
                                 />
                              )}
                              <span
                                 className={`rounded-full px-2 py-0.5 text-xs capitalize ${STATUS_TONE[tutor.status]}`}
                              >
                                 {tutor.status}
                              </span>
                              {tutor.featured && <Badge>Featured</Badge>}
                           </p>
                           <p className="text-sm text-muted-foreground">
                              {tutor.email}
                           </p>
                           {tutor.headline && (
                              <p className="text-sm">{tutor.headline}</p>
                           )}
                           <p className="text-xs text-muted-foreground">
                              {formatMoney(tutor.hourly_rate, 'USD')} / h ·{' '}
                              {tutor.subjects.length > 0
                                 ? tutor.subjects.join(', ')
                                 : 'No subjects'}{' '}
                              · profile {tutor.completeness}% complete
                           </p>
                           {tutor.rejection_reason && (
                              <p className="text-xs text-destructive">
                                 Rejected: {tutor.rejection_reason}
                              </p>
                           )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                           <a
                              href={show.url(tutor.slug)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-sm text-primary underline"
                           >
                              Preview
                              <ExternalLink className="h-3 w-3" />
                           </a>

                           {(tutor.status === 'pending' ||
                              tutor.status === 'rejected') && (
                              <Button
                                 type="button"
                                 size="sm"
                                 onClick={() => act(approve.url(tutor.id))}
                              >
                                 Approve
                              </Button>
                           )}
                           {tutor.status === 'pending' && (
                              <Button
                                 type="button"
                                 size="sm"
                                 variant="outline"
                                 onClick={() => setRejecting(tutor)}
                              >
                                 Reject
                              </Button>
                           )}
                           {tutor.status === 'approved' && (
                              <>
                                 <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                       put(feature.url(tutor.id), {
                                          featured: !tutor.featured,
                                       })
                                    }
                                 >
                                    {tutor.featured ? 'Unfeature' : 'Feature'}
                                 </Button>
                                 <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                       put(verify.url(tutor.id), {
                                          verified: !tutor.verified,
                                       })
                                    }
                                 >
                                    {tutor.verified ? 'Unverify' : 'Verify'}
                                 </Button>
                                 <ConfirmButton
                                    label="Suspend"
                                    title={`Suspend ${tutor.name}?`}
                                    description="The tutor disappears from the directory and cannot receive new bookings."
                                    confirmLabel="Suspend"
                                    onConfirm={() => act(suspend.url(tutor.id))}
                                 />
                              </>
                           )}
                           {tutor.status === 'suspended' && (
                              <Button
                                 type="button"
                                 size="sm"
                                 onClick={() => act(reinstate.url(tutor.id))}
                              >
                                 Reinstate
                              </Button>
                           )}
                        </div>
                     </div>
                  </Card>
               ))}
            </div>
         )}

         <Pager paginator={tutors} className="mt-6" />

         {rejecting && (
            <RejectDialog
               key={rejecting.id}
               tutor={rejecting}
               onClose={() => setRejecting(null)}
            />
         )}
      </>
   );
};

Tutors.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default Tutors;
