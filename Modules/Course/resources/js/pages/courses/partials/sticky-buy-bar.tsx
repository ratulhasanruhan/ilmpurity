import { router, usePage } from '@inertiajs/react';
import CheckoutItem from '@/components/checkout-item';
import { Button } from '@/components/ui/button';
import { store as storeEnrollment } from '@/routes/course-enrollments';
import { systemCurrency } from '@/lib/utils';

/**
 * Mobile-only sticky buy bar pinned to the bottom edge. Desktop keeps the
 * sidebar card's own button — this exists for ad traffic, which lands
 * almost entirely on phones.
 */
const StickyBuyBar = () => {
   const { course, system, translate, enrollment, auth } =
      usePage<CourseDetailsProps>().props;
   const { frontend } = translate;
   const { amount } = systemCurrency(system.fields['selling_currency']);

   // Already enrolled / has access — no buy bar needed.
   if (enrollment || auth.user?.role === 'instructor' || auth.user?.role === 'admin') {
      return null;
   }

   const isFree = course.pricing_type === 'free';
   const price = course.discount ? course.discount_price : course.price;

   return (
      <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:hidden">
         <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
               {isFree ? (
                  <p className="text-xl font-bold capitalize">
                     {course.pricing_type}
                  </p>
               ) : (
                  <div className="flex items-baseline gap-2">
                     <p className="text-xl font-bold">
                        {amount(price as number)}
                     </p>
                     {course.discount ? (
                        <>
                           <p className="text-sm text-muted-foreground line-through">
                              {amount(course.price)}
                           </p>
                           <p className="rounded bg-green-100 px-1.5 py-0.5 text-xs font-semibold text-green-700">
                              {course.discount}% OFF
                           </p>
                        </>
                     ) : null}
                  </div>
               )}
            </div>

            {isFree ? (
               <Button
                  size="lg"
                  className="shrink-0"
                  onClick={() =>
                     router.post(storeEnrollment(), {
                        user_id: auth.user?.id,
                        course_id: course.id,
                        enrollment_type: 'free',
                     })
                  }
               >
                  {frontend.enroll_now}
               </Button>
            ) : (
               <CheckoutItem item="course" item_id={course.id}>
                  <Button size="lg" className="shrink-0">
                     {frontend.buy_now}
                  </Button>
               </CheckoutItem>
            )}
         </div>
      </div>
   );
};

export default StickyBuyBar;
