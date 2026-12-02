import { cn } from '@/lib/utils';
import { CERTIFICATE_CATEGORIES } from './data/categories';
import type { CategoryId } from './types';

interface CategorySelectorProps {
   selected: CategoryId;
   onSelect: (id: CategoryId) => void;
}

const CategorySelector = ({ selected, onSelect }: CategorySelectorProps) => {
   return (
      <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1">
         {CERTIFICATE_CATEGORIES.map(({ id, icon, name, tagline }) => (
            <button
               key={id}
               type="button"
               onClick={() => onSelect(id)}
               title={tagline}
               aria-pressed={selected === id}
               className={cn(
                  'flex w-[100px] shrink-0 cursor-pointer snap-start flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-center transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  selected === id
                     ? 'border-primary bg-primary/10 ring-1 ring-primary'
                     : 'border-border bg-card hover:border-foreground/20 hover:bg-accent',
               )}
            >
               <span className="text-2xl leading-none" aria-hidden>
                  {icon}
               </span>
               <span
                  className={cn(
                     'text-xs leading-tight font-semibold',
                     selected === id ? 'text-primary' : 'text-foreground',
                  )}
               >
                  {name}
               </span>
            </button>
         ))}
      </div>
   );
};

export default CategorySelector;
