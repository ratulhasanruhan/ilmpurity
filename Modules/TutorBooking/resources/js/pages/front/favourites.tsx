import { Card } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import TutorCard from '../../components/tutor-card';

const Favourites = () => {
   const { tutors, currency } = usePage<TutoringFavouritesProps>().props;

   return (
      <div className="container py-8">
         <h1 className="mb-6 text-2xl font-bold">Saved tutors</h1>

         {tutors.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
               {tutors.map((tutor) => (
                  <TutorCard
                     key={tutor.slug}
                     tutor={tutor}
                     currency={currency}
                  />
               ))}
            </div>
         ) : (
            <Card className="p-10 text-center text-muted-foreground">
               You have not saved any tutors yet. Tap the heart on a tutor to
               keep them here.
            </Card>
         )}
      </div>
   );
};

Favourites.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Favourites;
