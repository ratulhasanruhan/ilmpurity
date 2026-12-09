import { usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { systemCurrency } from '@/lib/utils';
import { getPageSection } from '@/lib/page';
import { details } from '@/routes/products';
import Section from '../section';

const Books = () => {
   const { props } = usePage<IntroPageProps>();
   const { page, books, customize } = props;
   const booksSection = getPageSection(page, 'books');
   const { amount } = systemCurrency(props.system.fields['selling_currency']);

   if (!books || books.length === 0) {
      return null;
   }

   return (
      <div className="py-20">
         <Section
            customize={customize}
            pageSection={booksSection}
            containerClass="relative"
         >
            <div className="relative z-10">
               <div className="mx-auto text-center md:max-w-xl">
                  <p className="mb-1 font-medium text-secondary-foreground">
                     {booksSection?.title}
                  </p>
                  <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
                     {booksSection?.sub_title}
                  </h2>
                  <p className="text-muted-foreground">
                     {booksSection?.description}
                  </p>
               </div>

               <div className="grid grid-cols-2 gap-5 py-10 sm:grid-cols-3 lg:grid-cols-4">
                  {books.map((book) => (
                     <Link
                        key={book.id}
                        href={details({ slug: book.slug, id: book.id })}
                        className="group"
                     >
                        <Card className="overflow-hidden p-0 transition-shadow hover:shadow-lg">
                           {/* Portrait cover, ~2:3 */}
                           <div className="relative aspect-[2/3] w-full overflow-hidden bg-muted">
                              <img
                                 src={
                                    book.thumbnail ||
                                    '/assets/images/blank-image.jpg'
                                 }
                                 alt={book.title}
                                 className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                 onError={(e) => {
                                    const target =
                                       e.target as HTMLImageElement;
                                    target.src =
                                       '/assets/images/blank-image.jpg';
                                 }}
                              />
                              {book.type === 'physical' && (
                                 <span className="absolute top-2 left-2 rounded bg-primary/90 px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground uppercase">
                                    Physical
                                 </span>
                              )}
                           </div>

                           <CardContent className="p-3">
                              <p className="mb-1 line-clamp-2 text-sm font-semibold group-hover:text-secondary-foreground">
                                 {book.title}
                              </p>

                              <div className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                                 <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                 <span>
                                    {book.average_rating
                                       ? Number(
                                            book.average_rating,
                                         ).toFixed(1)
                                       : '0.0'}
                                 </span>
                                 <span>({book.reviews_count || 0})</span>
                              </div>

                              <p className="text-sm font-semibold">
                                 {book.pricing_type === 'free' ? (
                                    'Free'
                                 ) : book.discount ? (
                                    <>
                                       {amount(
                                          book.discount_price as number,
                                       )}
                                       <span className="ml-2 text-xs font-medium text-muted-foreground line-through">
                                          {amount(book.price as number)}
                                       </span>
                                    </>
                                 ) : (
                                    amount(book.price as number)
                                 )}
                              </p>
                           </CardContent>
                        </Card>
                     </Link>
                  ))}
               </div>

               <div className="flex justify-center">
                  <Button asChild variant="outline">
                     <Link href="/products/books" className="gap-2">
                        View All Books <ArrowRight className="h-4 w-4" />
                     </Link>
                  </Button>
               </div>
            </div>
         </Section>
      </div>
   );
};

export default Books;
