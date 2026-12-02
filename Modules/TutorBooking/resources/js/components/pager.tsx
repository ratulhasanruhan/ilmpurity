import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';

/**
 * Previous / numbered / next links for a Laravel paginator.
 */
const Pager = ({
   paginator,
   className,
}: {
   paginator: TutoringPaginator<unknown>;
   className?: string;
}) => {
   if (paginator.last_page <= 1) {
      return null;
   }

   return (
      <nav
         aria-label="Pagination"
         className={cn('flex flex-wrap items-center gap-1', className)}
      >
         {paginator.links.map((link, index) => {
            const label = link.label
               .replace('&laquo;', '‹')
               .replace('&raquo;', '›')
               .replace('Previous', 'Prev');
            const classes = cn(
               'rounded-md border px-3 py-1.5 text-sm',
               link.active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'hover:bg-muted',
               !link.url && 'pointer-events-none opacity-40',
            );

            return link.url ? (
               <Link key={index} href={link.url} className={classes}>
                  {label}
               </Link>
            ) : (
               <span key={index} className={classes}>
                  {label}
               </span>
            );
         })}
      </nav>
   );
};

export default Pager;
