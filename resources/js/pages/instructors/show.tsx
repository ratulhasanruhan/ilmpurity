import { Head, Link, router, usePage } from '@inertiajs/react';
import { Book, Grid, List, Star, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import CourseCard1 from '@/components/cards/course-card-1';
import RatingStars from '@/components/rating-stars';
import { Renderer } from '@/components/rich-editor';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
   Card,
   CardContent,
   CardHeader,
   CardTitle,
} from '@/components/ui/card';
import {
   Tooltip,
   TooltipContent,
   TooltipProvider,
   TooltipTrigger,
} from '@/components/ui/tooltip';
import LandingLayout from '@/layouts/landing';
import { getQueryParams } from '@/lib/route';
import { show } from '@/routes/instructors';
import { show as groupSessionsShow } from '@/routes/tutoring/group-sessions';
import SlotPicker from '@/tutorbooking/components/slot-picker';
import { formatDateTime, formatMoney } from '@/tutorbooking/lib/format';

interface TutorBookingProps {
   durations: number[];
   defaultDuration: number;
   maxAdvanceDays: number;
}

interface InstructorPageProps extends SharedData {
   instructor: Instructor;
   tutor?: any;
   tutorBooking?: TutorBookingProps;
   groupSessions?: any[];
   currency?: string;
}

const Show = ({
   instructor,
   system,
   translate,
   tutor,
   tutorBooking,
   groupSessions,
   currency,
   auth,
}: InstructorPageProps & { translate: any }) => {
   const { url } = usePage();
   const urlParams = getQueryParams(url);
   const viewType = urlParams['view'] ?? 'grid';
   const { frontend } = translate;
   const {
      id,
      user,
      courses,
      reviews_count,
      average_rating,
      enrollments_count,
   } = instructor;

   // Generate meta information for the instructor
   const pageTitle = `${user.name} - ${frontend.expert_instructor} | ${system.fields?.name}`;
   const pageDescription = `${frontend.learn_from} ${user.name}, ${frontend.expert_instructor_with} ${courses.length} ${frontend.courses_and} ${enrollments_count} ${frontend.students}. ${frontend.average_rating}: ${average_rating ? Number(average_rating).toFixed(1) : frontend.new} ${frontend.stars}.`;
   const pageKeywords = `${user.name}, instructor, online courses, ${system.fields?.keywords || frontend.instructor_fallback_keywords}, teacher, expert`;
   const instructorImage = user.photo || '';
   const siteName = system.fields?.name;
   const siteUrl = url;
   const siteOrigin =
      typeof window !== 'undefined'
         ? window.location.origin
         : url.split('/').slice(0, 3).join('/');
   const rating = average_rating ? Number(average_rating).toFixed(1) : null;

   return (
      <div className="container space-y-10 py-10 md:py-16">
         <Head>
            <title>{pageTitle}</title>
            <meta name="description" content={pageDescription} />
            <meta name="keywords" content={pageKeywords} />
            <meta
               name="author"
               content={system.fields?.author || frontend.default_author}
            />

            {/* Open Graph Tags */}
            <meta property="og:type" content="profile" />
            <meta property="og:url" content={siteUrl} />
            <meta
               property="og:title"
               content={`${user.name} - ${frontend.expert_instructor}`}
            />
            <meta property="og:description" content={pageDescription} />
            <meta property="og:site_name" content={siteName} />

            <meta property="og:image" content={instructorImage} />
            <meta property="og:image:width" content="400" />
            <meta property="og:image:height" content="400" />
            <meta
               property="og:image:alt"
               content={`${user.name} - ${frontend.instructor_profile}`}
            />

            {/* Profile specific Open Graph */}
            <meta
               property="profile:first_name"
               content={user.name.split(' ')[0]}
            />
            {user.name.split(' ').length > 1 && (
               <meta
                  property="profile:last_name"
                  content={user.name.split(' ').slice(1).join(' ')}
               />
            )}

            {/* Twitter Card Tags */}
            <meta name="twitter:card" content="summary" />
            <meta
               name="twitter:title"
               content={`${user.name} - ${frontend.expert_instructor}`}
            />
            <meta name="twitter:description" content={pageDescription} />
            {instructorImage && (
               <meta name="twitter:image" content={instructorImage} />
            )}

            {/* Instructor-specific meta */}
            <meta name="instructor:name" content={user.name} />
            <meta name="instructor:email" content={user.email} />
            <meta
               name="instructor:courses_count"
               content={courses.length.toString()}
            />
            <meta
               name="instructor:students_count"
               content={enrollments_count.toString()}
            />
            <meta
               name="instructor:reviews_count"
               content={reviews_count.toString()}
            />
            {rating && <meta name="instructor:rating" content={rating} />}

            {/* Schema.org structured data */}
            <script type="application/ld+json">
               {JSON.stringify({
                  '@context': 'https://schema.org',
                  '@type': 'Person',
                  name: user.name,
                  email: user.email,
                  ...(instructorImage && { image: instructorImage }),
                  jobTitle: frontend.online_course_instructor,
                  description: pageDescription,
                  url: siteUrl,
                  worksFor: {
                     '@type': 'Organization',
                     name: siteName,
                     url: siteOrigin,
                  },
                  knowsAbout: courses
                     .map((course) => course.title)
                     .filter(Boolean),
                  ...(rating && {
                     aggregateRating: {
                        '@type': 'AggregateRating',
                        ratingValue: rating,
                        reviewCount: reviews_count,
                        bestRating: 5,
                        worstRating: 1,
                     },
                  }),
                  hasCredential: courses
                     .map((course) => ({
                        '@type': 'EducationalOccupationalCredential',
                        name: `Instructor of ${course.title}`,
                        ...(course.short_description && {
                           description: course.short_description,
                        }),
                     }))
                     .filter((credential) => credential.name),
               })}
            </script>
         </Head>

         {/* Instructor Profile Card */}
         <div>
            <div className="flex items-center gap-4">
               <Avatar className="h-12 w-12">
                  <AvatarImage
                     src={user.photo || ''}
                     alt={user.name}
                     className="object-cover"
                  />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
               </Avatar>

               <div className="group">
                  <h3 className="text-xl font-semibold">{user.name}</h3>
                  <p className="text-gray-500">{user.email}</p>
               </div>

               <div className="ml-auto flex items-center gap-1">
                  <span className="text-xl font-semibold">
                     {average_rating ? Number(average_rating).toFixed(1) : 0}
                  </span>
                  <RatingStars
                     rating={average_rating || 0}
                     starClass="h-4 w-4"
                  />
               </div>
            </div>

            <div className="mt-6 flex gap-8">
               <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-gray-500" />
                  <span>
                     {enrollments_count} {frontend.students}
                  </span>
               </div>
               <div className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-gray-500" />
                  <span>
                     {courses.length} {frontend.courses}
                  </span>
               </div>
               <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-gray-500" />
                  <span>
                     {reviews_count} {frontend.reviews}
                  </span>
               </div>
            </div>

            {instructor.biography && (
               <div className="mt-6 text-sm leading-relaxed">
                  <Renderer value={instructor.biography} />
               </div>
            )}
         </div>

         {/* Booking: same identity as the tutor profile — book time here */}
         {tutor && tutorBooking && currency && (
            <div className="mb-10 grid gap-6 lg:grid-cols-3">
               <div className="lg:col-span-2">
                  {groupSessions && groupSessions.length > 0 && (
                     <Card>
                        <CardHeader>
                           <CardTitle className="text-base">
                              Group sessions
                           </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <ul className="divide-y">
                              {groupSessions.map((session) => (
                                 <li key={session.uuid}>
                                    <Link
                                       href={groupSessionsShow.url(
                                          session.uuid,
                                       )}
                                       className="flex items-center justify-between py-2 text-sm"
                                    >
                                       <span className="min-w-0">
                                          <span className="block truncate font-medium">
                                             {session.title}
                                          </span>
                                          <span className="text-muted-foreground">
                                             {formatDateTime(
                                                session.starts_at,
                                                Intl.DateTimeFormat()
                                                   .resolvedOptions()
                                                   .timeZone,
                                             )}{' '}
                                             · {session.duration_min} min ·{' '}
                                             {session.seats_paid}/
                                             {session.seats_total} seats
                                          </span>
                                       </span>
                                       <span className="text-muted-foreground">
                                          {formatMoney(
                                             session.price,
                                             session.currency,
                                          )}
                                       </span>
                                    </Link>
                                 </li>
                              ))}
                           </ul>
                        </CardContent>
                     </Card>
                  )}
               </div>

               <Card className="h-fit">
                  <CardHeader>
                     <CardTitle className="flex items-baseline justify-between text-base">
                        Book a session
                        <span className="text-lg">
                           {formatMoney(tutor.hourly_rate, currency)}
                           <span className="text-xs font-normal text-muted-foreground">
                              {' '}
                              / hour
                           </span>
                        </span>
                     </CardTitle>
                     {tutor.trial_rate !== null && (
                        <p className="text-xs text-muted-foreground">
                           Trial session:{' '}
                           {formatMoney(tutor.trial_rate, currency)}
                        </p>
                     )}
                  </CardHeader>
                  <CardContent>
                     {tutor.hourly_rate > 0 ? (
                        <SlotPicker
                           slug={tutor.slug}
                           durations={tutorBooking.durations}
                           defaultDuration={tutorBooking.defaultDuration}
                           maxAdvanceDays={tutorBooking.maxAdvanceDays}
                           rate={tutor.hourly_rate}
                           currency={currency}
                           subjects={(tutor.subject_details ?? []).map(
                              (subject: any) => ({
                                 id: subject.id,
                                 name: subject.name,
                              }),
                           )}
                           canBook={
                              auth?.user == null ||
                              auth?.user?.id !== instructor.user_id
                           }
                        />
                     ) : (
                        <p className="text-sm text-muted-foreground">
                           Booking is not open for this tutor yet.
                        </p>
                     )}
                  </CardContent>
               </Card>
            </div>
         )}

         {/* Course List Header */}
         <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">{frontend.all_courses}</h2>
            <div className="flex items-center space-x-2">
               <TooltipProvider delayDuration={0}>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <Button
                           size="icon"
                           variant={viewType === 'grid' ? 'default' : 'outline'}
                           onClick={() =>
                              router.get(show(id, { query: { view: 'grid' } }))
                           }
                        >
                           <Grid className="h-4 w-4" />
                        </Button>
                     </TooltipTrigger>
                     <TooltipContent>
                        <p>{frontend.grid_view}</p>
                     </TooltipContent>
                  </Tooltip>
               </TooltipProvider>

               <TooltipProvider delayDuration={0}>
                  <Tooltip>
                     <TooltipTrigger asChild>
                        <Button
                           size="icon"
                           variant={viewType === 'list' ? 'default' : 'outline'}
                           onClick={() =>
                              router.get(show(id, { query: { view: 'list' } }))
                           }
                        >
                           <List className="h-4 w-4" />
                        </Button>
                     </TooltipTrigger>
                     <TooltipContent>
                        <p>{frontend.list_view}</p>
                     </TooltipContent>
                  </Tooltip>
               </TooltipProvider>
            </div>
         </div>

         <div
            className={
               viewType === 'grid'
                  ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
                  : 'space-y-7'
            }
         >
            {courses.map((course) => (
               <CourseCard1
                  key={course.id}
                  course={course}
                  viewType={viewType as 'grid' | 'list'}
               />
            ))}
         </div>
      </div>
   );
};

Show.layout = (page: ReactNode) => <LandingLayout children={page} />;

export default Show;
