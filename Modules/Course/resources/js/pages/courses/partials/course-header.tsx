import RatingStars from '@/components/rating-stars';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import courseLanguages from '@/data/course-languages';
import { moduleAvailable } from '@/lib/plugin';
import { secondsToDuration } from '@/lib/utils';
import { show } from '@/routes/instructors';
import { Link, usePage } from '@inertiajs/react';
import {
   Award,
   CalendarClock,
   Clock,
   Globe,
   Star,
   Users,
} from 'lucide-react';

/**
 * Dark hero band at the top of the course details page — category chip,
 * title, short description and the at-a-glance meta row. The sidebar card
 * visually overlaps this band from below.
 */
const CourseHeader = ({ course }: { course: Course }) => {
   const { props } = usePage<SharedData>();
   const { translate, pluginStatuses } = props;
   const { frontend } = translate;
   const { title, short_description, instructor, average_rating } = course;
   const courseLanguage = courseLanguages.find(
      (language) => language.value === course.language,
   );
   const certificationEnabled = moduleAvailable(
      pluginStatuses,
      'Certification',
   );

   const meta: { icon: typeof Users; label: string }[] = [
      {
         icon: Users,
         label: `${course.enrollments_count || 0} ${frontend.enrolled_students}`,
      },
      {
         icon: Clock,
         label: secondsToDuration(course.lessons_duration as null | number),
      },
      ...(courseLanguage
         ? [{ icon: Globe, label: courseLanguage.label }]
         : []),
      ...(certificationEnabled
         ? [
              {
                 icon: Award,
                 label: frontend.course_certificate,
              },
           ]
         : []),
      {
         icon: CalendarClock,
         label:
            course.expiry_type === 'lifetime'
               ? 'Lifetime access'
               : `${course.expiry_duration}`,
      },
   ].filter((m) => m.label);

   return (
      <div className="space-y-5">
         <div className="flex flex-wrap items-center gap-2">
            {course.course_category?.title && (
               <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary-200">
                  {course.course_category.title}
               </span>
            )}
            {course.level && (
               <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 capitalize">
                  {course.level}
               </span>
            )}
            {course.pricing_type === 'free' && (
               <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold tracking-wide text-green-300 uppercase">
                  Free
               </span>
            )}
         </div>

         <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {title}
         </h1>

         {short_description && (
            <p className="max-w-3xl leading-relaxed text-white/70">
               {short_description}
            </p>
         )}

         <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/80">
            <span className="flex items-center gap-1.5">
               <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
               <span className="font-bold text-white">
                  {average_rating ? Number(average_rating).toFixed(1) : '0.0'}
               </span>
               <RatingStars rating={average_rating || 0} starClass="h-4 w-4" />
               {course.reviews_count ? (
                  <span className="text-white/60">
                     ({course.reviews_count})
                  </span>
               ) : null}
            </span>

            {meta.map(({ icon: Icon, label }) => (
               <span key={label} className="flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-white/60" />
                  {label}
               </span>
            ))}
         </div>

         {instructor?.user && (
            <Link
               href={show({ instructor: instructor.id })}
               className="group flex w-fit items-center gap-2 text-sm text-white/60"
            >
               <Avatar className="h-7 w-7">
                  <AvatarImage
                     src={instructor.user.photo || ''}
                     alt={instructor.user.name}
                     className="object-cover"
                  />
                  <AvatarFallback>{instructor.user.name[0]}</AvatarFallback>
               </Avatar>
               {frontend.instructor}:{' '}
               <span className="font-medium text-white group-hover:underline">
                  {instructor.user.name}
               </span>
            </Link>
         )}
      </div>
   );
};

export default CourseHeader;
