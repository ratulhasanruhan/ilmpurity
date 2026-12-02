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
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import type { ReactNode } from 'react';

/**
 * A confirmation dialog that collects a reason before posting to the server.
 */
const ReasonDialog = ({
   label,
   title,
   description,
   url,
   confirmLabel,
   required = false,
   variant = 'outline',
   size = 'sm',
}: {
   label: ReactNode;
   title: string;
   description: string;
   url: string;
   confirmLabel: string;
   required?: boolean;
   variant?: 'outline' | 'destructive' | 'default';
   size?: 'sm' | 'default';
}) => {
   const [open, setOpen] = useState(false);
   const [reason, setReason] = useState('');
   const [processing, setProcessing] = useState(false);
   const [error, setError] = useState<string>();

   const submit = () => {
      router.post(
         url,
         { reason },
         {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
            onError: (errors) => setError(errors.reason),
            onSuccess: () => setOpen(false),
         },
      );
   };

   return (
      <Dialog open={open} onOpenChange={setOpen}>
         <DialogTrigger asChild>
            <Button type="button" variant={variant} size={size}>
               {label}
            </Button>
         </DialogTrigger>
         <DialogContent>
            <DialogHeader>
               <DialogTitle>{title}</DialogTitle>
               <DialogDescription>{description}</DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
               <Label htmlFor="reason">
                  Reason{required ? '' : ' (optional)'}
               </Label>
               <Textarea
                  id="reason"
                  rows={3}
                  maxLength={300}
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
               />
               {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <DialogFooter>
               <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
               >
                  Keep it
               </Button>
               <Button
                  type="button"
                  variant={variant === 'outline' ? 'default' : variant}
                  disabled={processing || (required && reason.trim() === '')}
                  onClick={submit}
               >
                  {confirmLabel}
               </Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   );
};

export default ReasonDialog;
