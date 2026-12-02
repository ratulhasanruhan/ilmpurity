import { format, isValid, parseISO } from 'date-fns';
import { useState } from 'react';
import { DateTimePicker } from '@/components/datetime-picker';

interface Props {
   /** Submitted as a hidden `YYYY-MM-DD` input when set. */
   name?: string;
   defaultValue?: string | null;
   onChange?: (value: string) => void;
}

/**
 * Date-only picker that exchanges `YYYY-MM-DD` strings, so dates never shift
 * with the browser's time zone.
 */
const DateField = ({ name, defaultValue, onChange }: Props) => {
   const [date, setDate] = useState<Date>(() => {
      const parsed = defaultValue ? parseISO(defaultValue.slice(0, 10)) : null;

      return parsed && isValid(parsed) ? parsed : new Date(NaN);
   });
   const value = isValid(date) ? format(date, 'yyyy-MM-dd') : '';

   return (
      <>
         <DateTimePicker
            date={date}
            isDateOnly
            setDate={(next) => {
               setDate(next);
               onChange?.(format(next, 'yyyy-MM-dd'));
            }}
         />
         {name && <input type="hidden" name={name} value={value} />}
      </>
   );
};

export default DateField;
