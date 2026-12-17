import { router, usePage } from '@inertiajs/react';
import { ShieldCheck, Zap } from 'lucide-react';
import CheckoutItem from '@/components/checkout-item';
import { Button } from '@/components/ui/button';
import { store as storeEnrollment } from '@/routes/course-enrollments';
import { secondsToDuration, systemCurrency } from '@/lib/utils';

/**
 * Floating enroll bar pinned to the bottom edge on every screen size —
 * the main conversion element for ad traffic, so price, discount and the
 * CTA are always in view while the visitor scrolls the details.
 */
const StickyBuyBar = () => {
   const { course, system, translate, enrollment, auth } =
      usePage<CourseDetailsProps>().props;
   const { frontend } = translate;
   const { amount } = systemCurrency(system.fields['selling_currency']);

   // Already enrolled / has access — no buy bar needed.
   if (
      enrollment ||
      auth.user?.role === 'instructor' ||
      auth.user?.role === 'admin'
   ) {
      return null;
   }

   const isFree = course.pricing_type === 'free';
   const price = course.discount ? course.discount_price : course.price;
   const duration = course.lessons_duration
      ? secondsToDuration(course.lessons_duration)
      : null;

   return (
      <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 sm:px-6 sm:pb-4">
         <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-2xl border bg-card/95 px-4 py-3 shadow-2xl backdrop-blur-md sm:px-6">
            <div className="min-w-0">
               <p className="hidden truncate text-sm font-medium text-muted-foreground lg:block">
                  {course.title}
               </p>
               <div className="flex items-baseline gap-2">
                  {isFree ? (
                     <p className="text-xl font-bold capitalize">
                        {course.pricing_type}
                     </p>
                  ) : (
                     <>
                        <p className="text-xl font-bold tracking-tight sm:text-2xl">
                           {amount(price as number)}
                        </p>
                        {course.discount ? (
                           <>
                              <p className="text-sm text-muted-foreground line-through">
                                 {amount(course.price)}
                              </p>
                              <p className="flex items-center gap-0.5 rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">
                                 <Zap className="h-3 w-3" />
                                 {course.discount}% OFF
                              </p>
                           </>
                        ) : null}
                     </>
                  )}
               </div>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-1">
               {isFree ? (
                  <Button
                     size="lg"
                     className="rounded-xl px-8 shadow-lg"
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
                     <Button
                        size="lg"
                        className="rounded-xl px-8 shadow-lg"
                     >
                        {frontend.buy_now}
                     </Button>
                  </CheckoutItem>
               )}
               <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <ShieldCheck className="h-3 w-3" />
                  {course.expiry_type === 'lifetime'
                     ? 'Lifetime access'
                     : duration}
                  {' · '}Secure payment
               </p>
            </div>
         </div>
      </div>
   );
};

export default StickyBuyBar;
