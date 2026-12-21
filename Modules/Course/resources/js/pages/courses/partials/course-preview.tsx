import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import VideoPlayer from '@/components/video-player';
import courseLanguages from '@/data/course-languages';
import { moduleAvailable } from '@/lib/plugin';
import { secondsToDuration, systemCurrency } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import {
   BarChart3,
   Calendar,
   Clock,
   Languages,
   Mail,
   Play,
   Users,
} from 'lucide-react';
import EnrollOrPlayerButton from './course-player-button';

const CoursePreview = () => {
   const { course, system, translate, pluginStatuses } =
      usePage<CourseDetailsProps>().props;
   const { frontend } = translate;
   const certificationEnabled = moduleAvailable(
      pluginStatuses,
      'Certification',
   );
   const { amount } = systemCurrency(system.fields['selling_currency']);
   const courseLanguage = courseLanguages.find(
      (language) => language.value === course.language,
   );

   return (
      <div className="sticky top-24 space-y-5 rounded-lg border bg-card p-5 shadow">
         <div className="space-y-4">
            <div className="relative">
               <img
                  className="w-full rounded-lg"
                  src={course.thumbnail ?? '/assets/images/blank-image.jpg'}
                  alt=""
               />

               <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
                  {course.discount ? (
                     <span className="rounded-md bg-green-600 px-2 py-1 text-xs font-bold text-white shadow">
                        -{course.discount}% OFF
                     </span>
                  ) : null}
                  {course.pricing_type === 'free' && (
                     <span className="rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground shadow uppercase">
                        Free
                     </span>
                  )}
                  {course.level && (
                     <span className="rounded-md bg-black/60 px-2 py-1 text-xs font-medium text-white capitalize backdrop-blur">
                        {course.level}
                     </span>
                  )}
               </div>

               {course.preview && (
                  <Dialog>
                     <DialogTrigger asChild>
                        <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-black/70 p-4 transition-transform hover:scale-110">
                           <Play className="h-6 w-6 text-white" />
                        </button>
                     </DialogTrigger>

                     <DialogContent className="overflow-hidden p-0 md:min-w-3xl">
                        <VideoPlayer
                           source={{
                              type: 'video' as const,
                              sources: [
                                 {
                                    src: course.preview,
                                    type: 'video/mp4' as const,
                                 },
                              ],
                           }}
                        />
                     </DialogContent>
                  </Dialog>
               )}
            </div>

            <div>
               <h2 className="text-4xl font-bold capitalize">
                  {course.pricing_type === 'free' ? (
                     course.pricing_type
                  ) : course.discount ? (
                     <>
                        <span className="font-semibold">
                           {amount(course.discount_price as number)}
                        </span>
                        <span className="ml-2 text-base font-medium text-muted-foreground line-through">
                           {amount(course.price)}
                        </span>
                     </>
                  ) : (
                     <>
                        <span className="font-semibold">
                           {amount(course.price)}
                        </span>
                     </>
                  )}
               </h2>
               {course.discount ? (
                  <p className="mt-1 text-sm font-medium text-green-600">
                     You save {amount(course.price - (course.discount_price as number))}
                  </p>
               ) : null}
            </div>

            <EnrollOrPlayerButton />
         </div>

         <div className="space-y-4 pt-5">
            <div className="flex items-center justify-between">
               <span className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  {frontend.students}
               </span>
               <span>{course.enrollments_count || 0}</span>
            </div>

            <div className="flex items-center justify-between">
               <span className="flex items-center gap-2">
                  <Languages className="h-5 w-5" />
                  {frontend.language}
               </span>
               <span>{courseLanguage?.label}</span>
            </div>

            <div className="flex items-center justify-between">
               <span className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  {frontend.duration}
               </span>
               <span>
                  {secondsToDuration(course.lessons_duration as null | number)}
               </span>
            </div>

            <div className="flex items-center justify-between">
               <span className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  {frontend.level}
               </span>
               <span className="capitalize">{course.level}</span>
            </div>

            <div className="flex items-center justify-between">
               <span className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {frontend.expiry_period}
               </span>
               <span className="capitalize">
                  {course.expiry_type === 'lifetime'
                     ? 'lifetime'
                     : course?.expiry_duration}
               </span>
            </div>

            {certificationEnabled && (
               <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                     <Mail className="h-5 w-5" />
                     {frontend.certificate_included}
                  </span>
                  <span>Yes</span>
               </div>
            )}
         </div>
      </div>
   );
};

export default CoursePreview;
