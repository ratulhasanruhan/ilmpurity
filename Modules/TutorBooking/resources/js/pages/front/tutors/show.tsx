import CourseCard1 from '@/components/cards/course-card-1';
import RatingStars from '@/components/rating-stars';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LandingLayout from '@/layouts/landing';
import { cn } from '@/lib/utils';
import { toggle } from '@/routes/tutoring/favourites';
import { show as groupSessionsShow } from '@/routes/tutoring/group-sessions';
import { edit } from '@/routes/tutoring/profile';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
   BadgeCheck,
   CalendarClock,
   Facebook,
   Globe,
   Heart,
   Linkedin,
   MapPin,
   Pencil,
   Twitter,
   Users,
   Youtube,
} from 'lucide-react';
import type { ReactNode } from 'react';
import SlotPicker from '../../../components/slot-picker';
import { formatDateTime, formatMoney, initials, plural } from '../../../lib/format';

const SOCIAL_LABELS: Record<string, string> = {
   facebook: 'Facebook',
   linkedin: 'LinkedIn',
   youtube: 'YouTube',
   x: 'X',
   twitter: 'X',
   website: 'Website',
};

const SOCIAL_ICONS: Record<
   string,
   typeof Globe
> = {
   facebook: Facebook,
   linkedin: Linkedin,
   youtube: Youtube,
   x: Twitter,
   twitter: Twitter,
   website: Globe,
};

const Section = ({
   title,
   children,
}: {
   title: string;
   children: ReactNode;
}) => (
   <Card className="gap-4 py-5">
      <CardHeader>
         <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
   </Card>
);

const Show = () => {
   const { tutor, groupSessions, courses, students, booking, currency, isOwner, isPublished, auth, reviews } =
      usePage<TutorShowProps>().props;

   return (
      <>
         <Head title={`${tutor.name} · Online tutor`} />

         <div className="container py-8">
            {!isPublished && (
               <div
                  role="status"
                  className="mb-6 rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-900"
               >
                  This is a preview. Your profile is not visible to students
                  until it is approved.{' '}
                  {isOwner && (
                     <Link className="underline" href={edit.url()}>
                        Edit your profile
                     </Link>
                  )}
               </div>
            )}

            <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
               <div className="space-y-6">
                  <Card className="overflow-hidden pt-0">
                     <div className="h-24 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent" />
                     <CardContent className="px-6 pb-6">
                        <div className="-mt-10 flex flex-wrap items-end justify-between gap-3">
                           <Avatar className="h-28 w-28 ring-4 ring-card">
                              {tutor.photo && (
                                 <AvatarImage src={tutor.photo} alt="" />
                              )}
                              <AvatarFallback className="text-3xl">
                                 {initials(tutor.name)}
                              </AvatarFallback>
                           </Avatar>

                           <div className="flex items-center gap-2">
                              {isOwner && (
                                 <Button variant="outline" size="sm" asChild>
                                    <Link href={edit.url()}>
                                       <Pencil className="h-3.5 w-3.5" />
                                       Edit profile
                                    </Link>
                                 </Button>
                              )}
                              {auth.user && !isOwner && isPublished && (
                                 <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                       router.post(
                                          toggle.url(tutor.slug),
                                          {},
                                          { preserveScroll: true },
                                       )
                                    }
                                    aria-pressed={tutor.is_favourite}
                                 >
                                    <Heart
                                       className={cn(
                                          'h-4 w-4',
                                          tutor.is_favourite &&
                                             'fill-red-500 text-red-500',
                                       )}
                                    />
                                    {tutor.is_favourite ? 'Saved' : 'Save'}
                                 </Button>
                              )}
                           </div>
                        </div>

                        <div className="mt-4 space-y-2">
                           <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                              <h1 className="flex items-center gap-2 text-2xl font-bold">
                                 {tutor.name}
                                 {tutor.verified && (
                                    <BadgeCheck
                                       className="h-5 w-5 text-primary"
                                       aria-label="Verified tutor"
                                    />
                                 )}
                              </h1>
                              <Badge>{tutor.badge}</Badge>
                              {tutor.featured && (
                                 <Badge variant="secondary">Featured</Badge>
                              )}
                              {tutor.teaching_style && (
                                 <Badge variant="outline">
                                    {tutor.teaching_style}
                                 </Badge>
                              )}
                           </div>

                           {tutor.headline && (
                              <p className="text-muted-foreground">
                                 {tutor.headline}
                              </p>
                           )}

                           <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                              <span className="flex items-center gap-2">
                                 <RatingStars
                                    rating={tutor.rating}
                                    starClass="h-4 w-4"
                                 />
                                 {tutor.rating_count > 0
                                    ? `${tutor.rating.toFixed(1)} · ${plural(tutor.rating_count, 'review')}`
                                    : 'No reviews yet'}
                              </span>
                              {(tutor.city || tutor.country) && (
                                 <span className="flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {[tutor.city, tutor.country]
                                       .filter(Boolean)
                                       .join(', ')}
                                 </span>
                              )}
                           </div>

                           <div className="flex flex-wrap gap-2">
                              {(
                                 Object.entries(tutor.social_links) as [
                                    string,
                                    string,
                                 ][]
                              ).map(([name, url]) => {
                                 const Icon = SOCIAL_ICONS[name] ?? Globe;
                                 return (
                                    <a
                                       key={name}
                                       href={url}
                                       target="_blank"
                                       rel="noopener noreferrer"
                                       title={SOCIAL_LABELS[name] ?? name}
                                       className="flex h-8 w-8 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
                                    >
                                       <Icon className="h-4 w-4" />
                                    </a>
                                 );
                              })}
                           </div>

                           {[
                              {
                                 label: 'Sessions',
                                 value: tutor.sessions_completed,
                              },
                              { label: 'Students', value: students },
                              { label: 'Courses', value: courses.length },
                              {
                                 label: 'Years exp.',
                                 value: tutor.experience_years,
                              },
                           ].some((s) => s.value > 0) && (
                              <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
                                 {[
                                    {
                                       label: 'Sessions',
                                       value: tutor.sessions_completed,
                                    },
                                    { label: 'Students', value: students },
                                    {
                                       label: 'Courses',
                                       value: courses.length,
                                    },
                                    {
                                       label: 'Years exp.',
                                       value: tutor.experience_years,
                                    },
                                 ]
                                    .filter((s) => s.value > 0)
                                    .map((s) => (
                                       <div
                                          key={s.label}
                                          className="rounded-lg border bg-muted/40 px-3 py-2 text-center"
                                       >
                                          <div className="text-xl font-semibold">
                                             {s.value}
                                          </div>
                                          <div className="text-xs text-muted-foreground">
                                             {s.label}
                                          </div>
                                       </div>
                                    ))}
                              </div>
                           )}
                        </div>
                     </CardContent>
                  </Card>

                  {tutor.bio && (
                     <Section title="About">
                        <p className="text-sm leading-relaxed whitespace-pre-line">
                           {tutor.bio}
                        </p>
                        {tutor.best_for.length > 0 && (
                           <p className="mt-4 text-sm">
                              <span className="font-medium">Best for: </span>
                              {tutor.best_for.join(', ')}
                           </p>
                        )}
                        {tutor.languages.length > 0 && (
                           <p className="mt-1 text-sm">
                              <span className="font-medium">Teaches in: </span>
                              {tutor.languages.join(', ')}
                           </p>
                        )}
                     </Section>
                  )}

                  {groupSessions.length > 0 && (
                     <Card className="gap-4 border-primary/40 bg-primary/[0.04] py-5">
                        <CardHeader>
                           <CardTitle className="flex items-center gap-2 text-base">
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15">
                                 <Users className="h-4 w-4 text-primary" />
                              </span>
                              Upcoming group sessions
                              <Badge variant="secondary" className="ml-1">
                                 {groupSessions.length}
                              </Badge>
                           </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <ul className="space-y-3">
                              {groupSessions.map((session) => (
                                 <li key={session.uuid}>
                                    <Link
                                       href={groupSessionsShow.url(
                                          session.uuid,
                                       )}
                                       className="group flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4 transition hover:border-primary/60 hover:shadow-sm"
                                    >
                                       <span className="min-w-0 space-y-1">
                                          <span className="block truncate font-medium group-hover:text-primary">
                                             {session.title}
                                          </span>
                                          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                             <span className="flex items-center gap-1">
                                                <CalendarClock className="h-3.5 w-3.5" />
                                                {formatDateTime(
                                                   session.starts_at,
                                                   Intl.DateTimeFormat().resolvedOptions()
                                                      .timeZone,
                                                )}
                                             </span>
                                             <span>
                                                {session.duration_min} min
                                             </span>
                                             <span className="capitalize">
                                                {session.delivery}
                                             </span>
                                             <span>
                                                Book by{' '}
                                                {formatDateTime(
                                                   session.booking_deadline,
                                                   Intl.DateTimeFormat().resolvedOptions()
                                                      .timeZone,
                                                )}
                                             </span>
                                          </span>
                                       </span>
                                       <span className="flex items-center gap-3">
                                          <Badge
                                             variant={
                                                session.seats_left <= 2
                                                   ? 'destructive'
                                                   : 'secondary'
                                             }
                                          >
                                             {session.seats_left}{' '}
                                             {session.seats_left === 1
                                                ? 'seat'
                                                : 'seats'}{' '}
                                             left
                                          </Badge>
                                          <span className="text-sm font-semibold">
                                             {formatMoney(
                                                session.price,
                                                session.currency,
                                             )}
                                          </span>
                                       </span>
                                    </Link>
                                 </li>
                              ))}
                           </ul>
                        </CardContent>
                     </Card>
                  )}

                  {courses.length > 0 && (
                     <div className="space-y-4">
                        <h2 className="text-lg font-semibold">
                           Courses ({courses.length})
                        </h2>
                        <div className="grid gap-5 sm:grid-cols-2">
                           {courses.map((course) => (
                              <CourseCard1 key={course.id} course={course} />
                           ))}
                        </div>
                     </div>
                  )}


                  {tutor.subject_details.length > 0 && (
                     <Section title="Subjects">
                        <ul className="divide-y">
                           {tutor.subject_details.map((subject) => (
                              <li
                                 key={subject.id}
                                 className="flex items-center justify-between py-2 text-sm"
                              >
                                 <span>{subject.name}</span>
                                 <span className="flex items-center gap-3 text-muted-foreground">
                                    {subject.level && (
                                       <span className="capitalize">
                                          {subject.level}
                                       </span>
                                    )}
                                    {subject.rate !== null && (
                                       <span>
                                          {formatMoney(subject.rate, currency)}/
                                          h
                                       </span>
                                    )}
                                 </span>
                              </li>
                           ))}
                        </ul>
                     </Section>
                  )}

                  {tutor.credentials.length > 0 && (
                     <Section title="Experience and education">
                        <ul className="space-y-4">
                           {tutor.credentials.map((credential, index) => (
                              <li key={index} className="text-sm">
                                 <p className="flex items-center gap-1 font-medium">
                                    {credential.title}
                                    {credential.verified && (
                                       <BadgeCheck
                                          className="h-3.5 w-3.5 text-primary"
                                          aria-label="Verified"
                                       />
                                    )}
                                 </p>
                                 <p className="text-muted-foreground">
                                    {[
                                       credential.institution,
                                       credential.year_from &&
                                          `${credential.year_from}${credential.year_to ? `–${credential.year_to}` : ''}`,
                                    ]
                                       .filter(Boolean)
                                       .join(' · ')}
                                 </p>
                                 {credential.description && (
                                    <p className="mt-1">
                                       {credential.description}
                                    </p>
                                 )}
                              </li>
                           ))}
                        </ul>
                     </Section>
                  )}

                  {reviews.length > 0 && (
                     <Section title="Reviews">
                        <ul className="divide-y">
                           {reviews.map((review) => (
                              <li
                                 key={review.id}
                                 className="space-y-1 py-3 text-sm first:pt-0 last:pb-0"
                              >
                                 <div className="flex items-center justify-between">
                                    <RatingStars
                                       rating={review.rating}
                                       starClass="h-4 w-4"
                                    />
                                    <span className="text-muted-foreground">
                                       {review.student.split(' ')[0]}
                                    </span>
                                 </div>
                                 {review.comment && <p>{review.comment}</p>}
                                 {review.reply && (
                                    <p className="border-l-2 pl-3 text-muted-foreground">
                                       {tutor.name.split(' ')[0]}:{' '}
                                       {review.reply}
                                    </p>
                                 )}
                              </li>
                           ))}
                        </ul>
                     </Section>
                  )}

                  {tutor.intro_video_url && (
                     <Section title="Introduction">
                        <a
                           href={tutor.intro_video_url}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="text-sm text-primary underline"
                        >
                           Watch {tutor.name.split(' ')[0]}'s intro video
                        </a>
                     </Section>
                  )}
               </div>

               <aside>
                  <Card className="sticky top-24 gap-4 py-5">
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
                        {isPublished && tutor.hourly_rate > 0 ? (
                           <SlotPicker
                              slug={tutor.slug}
                              durations={booking.durations}
                              defaultDuration={booking.defaultDuration}
                              maxAdvanceDays={booking.maxAdvanceDays}
                              rate={tutor.hourly_rate}
                              currency={currency}
                              subjects={tutor.subject_details.map(
                                 (subject) => ({
                                    id: subject.id,
                                    name: subject.name,
                                 }),
                              )}
                              canBook={!isOwner}
                           />
                        ) : (
                           <p className="text-sm text-muted-foreground">
                              {isPublished
                                 ? 'Booking is not open for this tutor yet.'
                                 : 'Booking opens once the profile is approved.'}
                           </p>
                        )}
                     </CardContent>
                  </Card>
               </aside>
            </div>
         </div>
      </>
   );
};

Show.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Show;
