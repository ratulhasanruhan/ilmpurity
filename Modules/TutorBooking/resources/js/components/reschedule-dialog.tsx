import { Button } from '@/components/ui/button';
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import { browserTimezone } from '../lib/format';

/**
 * The tutor proposes a new start time; the student must accept it.
 */
const RescheduleDialog = ({ url }: { url: string }) => {
   const [open, setOpen] = useState(false);
   const [startsAt, setStartsAt] = useState('');
   const [reason, setReason] = useState('');
   const [processing, setProcessing] = useState(false);
   const [error, setError] = useState<string>();

   const submit = () => {
      router.post(
         url,
         { starts_at: new Date(startsAt).toISOString(), reason },
         {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
            onError: (errors) => setError(errors.starts_at ?? errors.reason),
            onSuccess: () => setOpen(false),
         },
      );
   };

   return (
      <Dialog open={open} onOpenChange={setOpen}>
         <DialogTrigger asChild>
            <Button type="button" variant="outline" size="sm">
               Propose new time
            </Button>
         </DialogTrigger>
         <DialogContent>
            <DialogHeader>
               <DialogTitle>Propose a new time</DialogTitle>
               <DialogDescription>
                  The student has to accept it. Until they do, the original time
                  stays booked.
               </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
               <div className="space-y-1.5">
                  <Label htmlFor="new-time">
                     New start ({browserTimezone()})
                  </Label>
                  <Input
                     id="new-time"
                     type="datetime-local"
                     value={startsAt}
                     onChange={(event) => setStartsAt(event.target.value)}
                  />
               </div>
               <div className="space-y-1.5">
                  <Label htmlFor="reschedule-reason">Reason (optional)</Label>
                  <Textarea
                     id="reschedule-reason"
                     rows={2}
                     maxLength={300}
                     value={reason}
                     onChange={(event) => setReason(event.target.value)}
                  />
               </div>
               {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <DialogFooter>
               <Button
                  type="button"
                  disabled={processing || startsAt === ''}
                  onClick={submit}
               >
                  Send proposal
               </Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   );
};

export default RescheduleDialog;
