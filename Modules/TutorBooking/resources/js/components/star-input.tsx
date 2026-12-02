import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

/**
 * Choose 1 to 5 stars. A radio group, so it works with the keyboard.
 */
const StarInput = ({
   value,
   onChange,
}: {
   value: number;
   onChange: (value: number) => void;
}) => (
   <div role="radiogroup" aria-label="Rating" className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
         <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
            onClick={() => onChange(star)}
         >
            <Star
               className={cn(
                  'h-7 w-7',
                  star <= value
                     ? 'fill-yellow-400 text-yellow-400'
                     : 'text-muted-foreground',
               )}
            />
         </button>
      ))}
   </div>
);

export default StarInput;
