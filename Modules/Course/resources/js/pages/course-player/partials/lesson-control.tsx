import { Button } from '@/components/ui/button';
import courseRoutes from '@/routes/course';
import { Link, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const LessonControl = () => {
   const { props } = usePage<CoursePlayerProps>();
   const { watchHistory, translate, direction } = props;
   const { button } = translate;
   const isRtl = direction === 'rtl';
   const PreviousIcon = isRtl ? ChevronRight : ChevronLeft;
   const NextIcon = isRtl ? ChevronLeft : ChevronRight;

   const previousHref = watchHistory.prev_watching_id
      ? courseRoutes.play.start({
           type: watchHistory.prev_watching_type as string,
           watch_history: watchHistory.id,
           lesson_id: watchHistory.prev_watching_id,
        })
      : null;

   const nextHref = watchHistory.next_watching_id
      ? courseRoutes.play.start({
           type: watchHistory.next_watching_type as string,
           watch_history: watchHistory.id,
           lesson_id: watchHistory.next_watching_id,
        })
      : null;

   return (
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-4">
         {previousHref ? (
            <Button asChild variant="outline" className="min-w-28">
               <Link href={previousHref}>
                  <PreviousIcon />
                  {button.previous}
               </Link>
            </Button>
         ) : (
            <Button variant="outline" className="min-w-28" disabled>
               <PreviousIcon />
               {button.previous}
            </Button>
         )}

         {nextHref ? (
            <Button asChild className="min-w-28">
               <Link href={nextHref}>
                  {button.next}
                  <NextIcon />
               </Link>
            </Button>
         ) : (
            <Button className="min-w-28" disabled>
               {button.next}
               <NextIcon />
            </Button>
         )}
      </div>
   );
};

export default LessonControl;
