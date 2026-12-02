import { format } from 'date-fns';
import { CalendarIcon, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { useLang } from '@/hooks/use-lang';
import { cn } from '@/lib/utils';

interface DateTimePickerProps {
   date: Date;
   setDate: (date: Date) => void;
   isDateOnly?: boolean;
   isTimeOnly?: boolean;
}

export function DateTimePicker({
   date,
   setDate,
   isDateOnly,
   isTimeOnly,
}: DateTimePickerProps) {
   const { button } = useLang();
   const minuteOptions = Array.from({ length: 60 }, (_, i) => i);
   const hourOptions = Array.from({ length: 12 }, (_, i) => i + 1);

   const showDateOnly = Boolean(isDateOnly && !isTimeOnly);
   const showTimeOnly = Boolean(isTimeOnly && !isDateOnly);
   const showDate = !showTimeOnly;
   const showTime = !showDateOnly;

   const isValidDate = date instanceof Date && !isNaN(date.getTime());

   const handleTimeChange = (
      type: 'hour' | 'minute' | 'meridiem',
      value: string,
   ) => {
      const newDate = isValidDate ? new Date(date) : new Date();

      if (type === 'hour') {
         let hour = parseInt(value);

         if (newDate.getHours() >= 12) {
            // PM
            hour = hour === 12 ? 12 : hour + 12;
         } else {
            // AM
            hour = hour === 12 ? 0 : hour;
         }

         newDate.setHours(hour);
      } else if (type === 'minute') {
         newDate.setMinutes(parseInt(value));
      } else if (type === 'meridiem') {
         const hours = newDate.getHours();

         if (value === 'PM' && hours < 12) {
            newDate.setHours(hours + 12);
         } else if (value === 'AM' && hours >= 12) {
            newDate.setHours(hours - 12);
         }
      }

      setDate(newDate);
   };

   return (
      <Popover>
         <PopoverTrigger asChild>
            <Button
               variant={'outline'}
               className={cn(
                  'h-10 w-full justify-between rounded-lg px-3 text-left font-normal transition-[color,box-shadow]',
                  'hover:border-zinc-900 focus-visible:border-zinc-900 focus-visible:ring-1 focus-visible:ring-zinc-900 data-[state=open]:border-zinc-900 data-[state=open]:ring-1 data-[state=open]:ring-zinc-900 dark:hover:border-zinc-50 dark:focus-visible:border-zinc-50 dark:focus-visible:ring-zinc-50 dark:data-[state=open]:border-zinc-50 dark:data-[state=open]:ring-zinc-50',
                  !isValidDate && 'text-muted-foreground',
               )}
            >
               {isValidDate ? (
                  showTimeOnly ? (
                     format(date, 'p')
                  ) : showDateOnly ? (
                     format(date, 'PPP')
                  ) : (
                     format(date, 'PPP p')
                  )
               ) : (
                  <span>
                     {showTimeOnly
                        ? (button as Record<string, string>)?.pick_a_time ||
                          'Pick a time'
                        : button.pick_a_date}
                  </span>
               )}
               {showTimeOnly ? (
                  <Clock className="ml-2 h-4 w-4" />
               ) : (
                  <CalendarIcon className="ml-2 h-4 w-4" />
               )}
            </Button>
         </PopoverTrigger>
         <PopoverContent className="w-auto p-0" align="start">
            {showDate && (
               <Calendar
                  mode="single"
                  selected={isValidDate ? date : undefined}
                  onSelect={(newDate) => {
                     if (!newDate) {
                        return;
                     }

                     if (showTime && isValidDate) {
                        const updated = new Date(newDate);
                        updated.setHours(
                           date.getHours(),
                           date.getMinutes(),
                           date.getSeconds(),
                        );
                        setDate(updated);
                     } else {
                        setDate(newDate);
                     }
                  }}
                  initialFocus
               />
            )}
            {showTime && (
               <div
                  className={cn(
                     'flex items-center gap-2 p-3',
                     showDate && 'border-t',
                  )}
               >
                  <Select
                     value={isValidDate ? format(date, 'h') : '12'}
                     onValueChange={(value) => handleTimeChange('hour', value)}
                  >
                     <SelectTrigger className="w-[70px]">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        {hourOptions.map((hour) => (
                           <SelectItem key={hour} value={hour.toString()}>
                              {hour.toString().padStart(2, '0')}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
                  <span>:</span>
                  <Select
                     value={isValidDate ? date.getMinutes().toString() : '0'}
                     onValueChange={(value) =>
                        handleTimeChange('minute', value)
                     }
                  >
                     <SelectTrigger className="w-[70px]">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        {minuteOptions.map((minute) => (
                           <SelectItem key={minute} value={minute.toString()}>
                              {minute.toString().padStart(2, '0')}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
                  <Select
                     value={isValidDate ? format(date, 'a') : 'AM'}
                     onValueChange={(value) =>
                        handleTimeChange('meridiem', value)
                     }
                  >
                     <SelectTrigger className="w-[70px]">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="AM">AM</SelectItem>
                        <SelectItem value="PM">PM</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
            )}
         </PopoverContent>
      </Popover>
   );
}
