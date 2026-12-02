import Breadcrumbs from '@/components/breadcrumbs';
import LoadingButton from '@/components/loading-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import DashboardLayout from '@/layouts/dashboard/layout';
import { index, update } from '@/routes/tutoring/admin/subject-requests';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import Pager from '../../components/pager';

const ReplyDialog = ({
   request,
   statuses,
   onClose,
}: {
   request: AdminSubjectRequestRow;
   statuses: string[];
   onClose: () => void;
}) => {
   const form = useForm({
      status: request.status,
      admin_reply: request.admin_reply ?? '',
   });

   const submit = (event: FormEvent) => {
      event.preventDefault();
      form.put(update.url(request.id), {
         preserveScroll: true,
         onSuccess: onClose,
      });
   };

   return (
      <Dialog open onOpenChange={(open) => !open && onClose()}>
         <DialogContent>
            <DialogHeader>
               <DialogTitle>{request.subject_name}</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground">
               {request.name} · {request.email}
            </p>
            {request.details && <p className="text-sm">{request.details}</p>}

            <form onSubmit={submit} className="space-y-4">
               <div className="space-y-1.5">
                  <Label>Status</Label>
                  <Select
                     value={form.data.status}
                     onValueChange={(value) => form.setData('status', value)}
                  >
                     <SelectTrigger className="capitalize">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        {statuses.map((status) => (
                           <SelectItem
                              key={status}
                              value={status}
                              className="capitalize"
                           >
                              {status}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
               </div>

               <div className="space-y-1.5">
                  <Label htmlFor="admin-reply">Note or reply</Label>
                  <Textarea
                     id="admin-reply"
                     rows={4}
                     value={form.data.admin_reply}
                     onChange={(event) =>
                        form.setData('admin_reply', event.target.value)
                     }
                  />
               </div>

               <LoadingButton
                  type="submit"
                  loading={form.processing}
                  disabled={form.processing}
               >
                  Save
               </LoadingButton>
            </form>
         </DialogContent>
      </Dialog>
   );
};

const SubjectRequests = () => {
   const { requests, statuses, filter } =
      usePage<AdminSubjectRequestsPageProps>().props;
   const [replying, setReplying] = useState<AdminSubjectRequestRow | null>(
      null,
   );

   return (
      <>
         <Breadcrumbs
            title="Subject requests"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Subject requests' },
            ]}
            className="mb-4"
         />

         <div className="mb-4 flex flex-wrap gap-2">
            <Link
               href={index.url()}
               className={`rounded-md border px-3 py-1.5 text-sm ${!filter ? 'bg-primary text-primary-foreground' : ''}`}
            >
               All
            </Link>
            {statuses.map((status) => (
               <Button
                  key={status}
                  type="button"
                  size="sm"
                  variant={filter === status ? 'default' : 'outline'}
                  className="capitalize"
                  onClick={() =>
                     router.get(index.url({ query: { status } }), {})
                  }
               >
                  {status}
               </Button>
            ))}
         </div>

         {requests.data.length === 0 ? (
            <Card className="p-10 text-center text-muted-foreground">
               No subject requests.
            </Card>
         ) : (
            <div className="space-y-3">
               {requests.data.map((request) => (
                  <Card
                     key={request.id}
                     className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                     <div className="min-w-0">
                        <p className="font-medium">{request.subject_name}</p>
                        <p className="text-sm text-muted-foreground">
                           {request.name} · {request.email}
                        </p>
                        {request.details && (
                           <p className="mt-1 line-clamp-2 text-sm">
                              {request.details}
                           </p>
                        )}
                     </div>
                     <div className="flex items-center gap-3">
                        <Badge variant="outline" className="capitalize">
                           {request.status}
                        </Badge>
                        <Button
                           type="button"
                           variant="outline"
                           size="sm"
                           onClick={() => setReplying(request)}
                        >
                           Respond
                        </Button>
                     </div>
                  </Card>
               ))}
            </div>
         )}

         <Pager paginator={requests} className="mt-6" />

         {replying && (
            <ReplyDialog
               key={replying.id}
               request={replying}
               statuses={statuses}
               onClose={() => setReplying(null)}
            />
         )}
      </>
   );
};

SubjectRequests.layout = (page: ReactNode) => (
   <DashboardLayout children={page} />
);

export default SubjectRequests;
