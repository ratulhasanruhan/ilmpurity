import { usePage } from '@inertiajs/react';
import { ListFilter } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
   Sheet,
   SheetContent,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet';

interface FilterDrawerProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   children: ReactNode;
}

const FilterDrawer = ({ open, onOpenChange, children }: FilterDrawerProps) => {
   const { translate } = usePage<SharedData>().props;
   const title = translate.button.filter || 'Filter';

   return (
      <Sheet open={open} onOpenChange={onOpenChange}>
         <SheetTrigger asChild>
            <Button size="icon" variant="outline" aria-label={title}>
               <ListFilter className="h-5 w-5" />
            </Button>
         </SheetTrigger>

         <SheetContent
            side="left"
            className="flex w-[min(100%,280px)] flex-col gap-0 border-border p-0 sm:max-w-sm"
         >
            <SheetHeader className="border-b px-4 py-4 pr-12 text-left">
               <SheetTitle className="text-base font-semibold">
                  {title}
               </SheetTitle>
            </SheetHeader>

            <ScrollArea className="min-h-0 flex-1">
               <div className="p-4">{children}</div>
            </ScrollArea>
         </SheetContent>
      </Sheet>
   );
};

export default FilterDrawer;
