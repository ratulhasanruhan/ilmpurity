import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import LandingLayout from '@/layouts/landing';
import { index } from '@/routes/tutoring/tutors';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import Pager from '../../../components/pager';
import TutorCard from '../../../components/tutor-card';

const ANY = 'any';

const SORTS = [
   { value: 'best', label: 'Best match' },
   { value: 'rating', label: 'Highest rated' },
   { value: 'price_asc', label: 'Price: low to high' },
   { value: 'price_desc', label: 'Price: high to low' },
   { value: 'newest', label: 'Newest' },
];

const RATINGS = [
   { value: '4.5', label: '4.5 & up' },
   { value: '4', label: '4.0 & up' },
   { value: '3', label: '3.0 & up' },
];

const TutorsIndex = () => {
   const { tutors, facets, filters, currency } =
      usePage<TutorDirectoryProps>().props;
   const [query, setQuery] = useState(filters.q ?? '');
   const [minRate, setMinRate] = useState(String(filters.min_rate ?? ''));
   const [maxRate, setMaxRate] = useState(String(filters.max_rate ?? ''));

   const apply = (changes: Partial<Record<string, string | undefined>>) => {
      const next: Record<string, string> = {};

      Object.entries({ ...filters, ...changes }).forEach(([key, value]) => {
         if (value !== undefined && value !== '' && value !== ANY) {
            next[key] = String(value);
         }
      });

      router.get(index.url(), next, { preserveState: true, replace: true });
   };

   const select = (
      label: string,
      key: keyof TutorDirectoryFilters,
      options: { value: string; label: string }[],
      anyLabel: string,
   ) => (
      <div className="space-y-1.5">
         <Label>{label}</Label>
         <Select
            value={String(filters[key] ?? ANY)}
            onValueChange={(value) => apply({ [key]: value })}
         >
            <SelectTrigger>
               <SelectValue />
            </SelectTrigger>
            <SelectContent>
               <SelectItem value={ANY}>{anyLabel}</SelectItem>
               {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                     {option.label}
                  </SelectItem>
               ))}
            </SelectContent>
         </Select>
      </div>
   );

   return (
      <div className="container py-8">
         <div className="mb-6">
            <h1 className="text-2xl font-bold">Find the right tutor</h1>
            <p className="mt-1 text-sm text-muted-foreground">
               {tutors.total} tutor{tutors.total === 1 ? '' : 's'} ready to help
               you learn.
            </p>
         </div>

         <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <aside>
               <Card className="space-y-4 p-5">
                  <form
                     className="space-y-1.5"
                     onSubmit={(event) => {
                        event.preventDefault();
                        apply({ q: query });
                     }}
                  >
                     <Label htmlFor="tutor-search">Search</Label>
                     <Input
                        id="tutor-search"
                        type="search"
                        placeholder="Name, subject or keyword"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        onBlur={() =>
                           query !== (filters.q ?? '') && apply({ q: query })
                        }
                     />
                  </form>

                  {select(
                     'Subject',
                     'subject',
                     facets.categories.flatMap((category) =>
                        category.subjects.map((subject) => ({
                           value: subject.slug,
                           label: `${subject.name} · ${category.name}`,
                        })),
                     ),
                     'All subjects',
                  )}

                  {select(
                     'Language',
                     'language',
                     facets.languages.map((language) => ({
                        value: language,
                        label: language,
                     })),
                     'Any language',
                  )}

                  <div className="space-y-1.5">
                     <Label>Hourly rate ({currency})</Label>
                     <div className="flex items-center gap-2">
                        <Input
                           type="number"
                           min={0}
                           placeholder="Min"
                           aria-label="Minimum hourly rate"
                           value={minRate}
                           onChange={(event) => setMinRate(event.target.value)}
                           onBlur={() => apply({ min_rate: minRate })}
                        />
                        <span aria-hidden="true">–</span>
                        <Input
                           type="number"
                           min={0}
                           placeholder="Max"
                           aria-label="Maximum hourly rate"
                           value={maxRate}
                           onChange={(event) => setMaxRate(event.target.value)}
                           onBlur={() => apply({ max_rate: maxRate })}
                        />
                     </div>
                  </div>

                  {select('Rating', 'min_rating', RATINGS, 'Any rating')}
                  {select('Sort by', 'sort', SORTS, 'Best match')}

                  <button
                     type="button"
                     className="text-sm text-muted-foreground underline"
                     onClick={() => {
                        setQuery('');
                        setMinRate('');
                        setMaxRate('');
                        router.get(index.url(), {}, { replace: true });
                     }}
                  >
                     Clear filters
                  </button>
               </Card>
            </aside>

            <section>
               {tutors.data.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                     {tutors.data.map((tutor) => (
                        <TutorCard
                           key={tutor.slug}
                           tutor={tutor}
                           currency={currency}
                        />
                     ))}
                  </div>
               ) : (
                  <Card className="p-10 text-center text-muted-foreground">
                     No tutors match these filters yet. Try removing one.
                  </Card>
               )}

               <Pager paginator={tutors} className="mt-8" />
            </section>
         </div>
      </div>
   );
};

TutorsIndex.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default TutorsIndex;
