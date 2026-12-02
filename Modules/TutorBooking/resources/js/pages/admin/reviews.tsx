import Breadcrumbs from '@/components/breadcrumbs';
import RatingStars from '@/components/rating-stars';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import { index, visibility } from '@/routes/tutoring/admin/reviews';
import { Head, Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Pager from '../../components/pager';
import { browserTimezone, formatDateTime } from '../../lib/format';

const Reviews = () => {
   const { reviews, status } = usePage<AdminReviewsProps>().props;
   const timezone = browserTimezone();

   return (
      <div className="space-y-6">
         <Head title="Tutor reviews" />
         <Breadcrumbs
            title="Reviews"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Reviews' },
            ]}
         />

         <div className="flex gap-2">
            <Button asChild variant={status ? 'outline' : 'default'} size="sm">
               <Link href={index.url()}>All</Link>
            </Button>
            <Button
               asChild
               variant={status === 'hidden' ? 'default' : 'outline'}
               size="sm"
            >
               <Link href={index.url({ query: { status: 'hidden' } })}>
                  Hidden
               </Link>
            </Button>
         </div>

         {reviews.data.length === 0 && (
            <Card className="p-10 text-center text-muted-foreground">
               No reviews yet.
            </Card>
         )}

         {reviews.data.map((review) => (
            <Card key={review.id} className="space-y-2 p-4 text-sm">
               <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                     <RatingStars rating={review.rating} starClass="h-4 w-4" />
                     <span>
                        {review.student} → {review.tutor}
                     </span>
                     {review.status === 'hidden' && (
                        <Badge variant="secondary">Hidden</Badge>
                     )}
                  </div>
                  <span className="text-muted-foreground">
                     {formatDateTime(review.created_at, timezone)}
                  </span>
               </div>
               {review.comment && <p>{review.comment}</p>}
               {review.reply && (
                  <p className="border-l-2 pl-3 text-muted-foreground">
                     Tutor reply: {review.reply}
                  </p>
               )}
               <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                     router.put(
                        visibility.url(review.id),
                        { visible: review.status === 'hidden' },
                        { preserveScroll: true },
                     )
                  }
               >
                  {review.status === 'hidden' ? 'Show again' : 'Hide'}
               </Button>
            </Card>
         ))}

         <Pager paginator={reviews} />
      </div>
   );
};

Reviews.layout = (page: ReactNode) => <DashboardLayout>{page}</DashboardLayout>;

export default Reviews;
