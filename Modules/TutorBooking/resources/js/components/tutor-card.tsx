import RatingStars from '@/components/rating-stars';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { toggle } from '@/routes/tutoring/favourites';
import { show } from '@/routes/tutoring/tutors';
import { Link, router, usePage } from '@inertiajs/react';
import { BadgeCheck, Heart, MapPin } from 'lucide-react';
import { formatMoney, initials } from '../lib/format';

const TutorCard = ({
   tutor,
   currency,
}: {
   tutor: TutorCardData;
   currency: string;
}) => {
   const { auth } = usePage<SharedData>().props;

   const toggleFavourite = () =>
      router.post(toggle.url(tutor.slug), {}, { preserveScroll: true });

   return (
      <Card
         className={cn(
            'relative flex flex-col gap-4 p-5',
            tutor.featured && 'border-primary/50',
         )}
      >
         {tutor.featured && (
            <Badge className="absolute top-3 left-3">Featured</Badge>
         )}

         {auth.user && (
            <button
               type="button"
               onClick={toggleFavourite}
               aria-label={
                  tutor.is_favourite
                     ? 'Remove from favourites'
                     : 'Add to favourites'
               }
               aria-pressed={tutor.is_favourite}
               className="absolute top-3 right-3 rounded-full p-1.5 hover:bg-muted"
            >
               <Heart
                  className={cn(
                     'h-5 w-5',
                     tutor.is_favourite && 'fill-red-500 text-red-500',
                  )}
               />
            </button>
         )}

         <div className="mt-4 flex items-start gap-4">
            <Avatar className="h-16 w-16">
               {tutor.photo && <AvatarImage src={tutor.photo} alt="" />}
               <AvatarFallback>{initials(tutor.name)}</AvatarFallback>
            </Avatar>

            <div className="min-w-0 space-y-1">
               <Link
                  href={show.url(tutor.slug)}
                  className="flex items-center gap-1 text-lg font-semibold hover:underline"
               >
                  <span className="truncate">{tutor.name}</span>
                  {tutor.verified && (
                     <BadgeCheck
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-label="Verified tutor"
                     />
                  )}
               </Link>
               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <RatingStars rating={tutor.rating} starClass="h-3.5 w-3.5" />
                  <span>
                     {tutor.rating_count > 0
                        ? `${tutor.rating.toFixed(1)} (${tutor.rating_count})`
                        : 'New'}
                  </span>
               </div>
               {tutor.country && (
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                     <MapPin className="h-3 w-3" />
                     {tutor.country}
                  </p>
               )}
            </div>
         </div>

         {tutor.headline && (
            <p className="line-clamp-2 text-sm text-muted-foreground">
               {tutor.headline}
            </p>
         )}

         <div className="flex flex-wrap gap-1.5">
            {tutor.subjects.slice(0, 4).map((subject) => (
               <Badge key={subject} variant="secondary">
                  {subject}
               </Badge>
            ))}
            {tutor.subjects.length > 4 && (
               <Badge variant="outline">+{tutor.subjects.length - 4}</Badge>
            )}
         </div>

         <div className="mt-auto flex items-end justify-between border-t pt-4">
            <div>
               <p className="text-lg font-semibold">
                  {formatMoney(tutor.hourly_rate, currency)}
                  <span className="text-xs font-normal text-muted-foreground">
                     {' '}
                     / hour
                  </span>
               </p>
               <p className="text-xs text-muted-foreground">{tutor.badge}</p>
            </div>
            <Link
               href={show.url(tutor.slug)}
               className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
               View profile
            </Link>
         </div>
      </Card>
   );
};

export default TutorCard;
