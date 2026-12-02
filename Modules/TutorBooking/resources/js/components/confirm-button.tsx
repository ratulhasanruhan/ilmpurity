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
import { useState } from 'react';
import type { ReactNode } from 'react';

/**
 * A button that asks "are you sure?" before running a destructive action.
 */
const ConfirmButton = ({
   label,
   title,
   description,
   confirmLabel = 'Confirm',
   onConfirm,
   variant = 'outline',
   size = 'sm',
}: {
   label: ReactNode;
   title: string;
   description: string;
   confirmLabel?: string;
   onConfirm: () => void;
   variant?: 'outline' | 'destructive' | 'ghost';
   size?: 'sm' | 'default' | 'icon';
}) => {
   const [open, setOpen] = useState(false);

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
            <DialogFooter>
               <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
               >
                  Cancel
               </Button>
               <Button
                  type="button"
                  variant="destructive"
                  onClick={() => {
                     onConfirm();
                     setOpen(false);
                  }}
               >
                  {confirmLabel}
               </Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   );
};

export default ConfirmButton;
