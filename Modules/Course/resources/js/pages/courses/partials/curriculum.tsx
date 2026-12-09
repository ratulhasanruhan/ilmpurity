import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from '@/components/ui/accordion';
import { Separator } from '@/components/ui/separator';
import { usePage } from '@inertiajs/react';
import { File, FileQuestion, FileText, Image, Video } from 'lucide-react';

type ChildItem =
   | { type: 'lesson'; key: string; item: SectionLesson }
   | { type: 'quiz'; key: string; item: SectionQuiz }
   | { type: 'section'; key: string; item: CourseSection };

const orderedChildren = (
   section: CourseSection,
   allSections: CourseSection[],
): ChildItem[] => {
   const items: ChildItem[] = [
      ...section.section_lessons.map(
         (lesson): ChildItem => ({
            type: 'lesson',
            key: `lesson:${lesson.id}`,
            item: lesson,
         }),
      ),
      ...section.section_quizzes.map(
         (quiz): ChildItem => ({
            type: 'quiz',
            key: `quiz:${quiz.id}`,
            item: quiz,
         }),
      ),
      ...allSections
         .filter((s) => s.parent_id === section.id)
         .map(
            (child): ChildItem => ({
               type: 'section',
               key: `section:${child.id}`,
               item: child,
            }),
         ),
   ];

   const order = section.children_order;
   if (!order || order.length === 0) {
      return items;
   }

   const rank = new Map(order.map((ref, i) => [ref, i]));
   return items.sort((a, b) => {
      const ra = rank.get(a.key) ?? Number.MAX_SAFE_INTEGER;
      const rb = rank.get(b.key) ?? Number.MAX_SAFE_INTEGER;
      return ra - rb;
   });
};

const LessonRow = ({ lesson }: { lesson: SectionLesson }) => {
   const videoTypes = ['video', 'video_url'];

   return (
      <div className="flex items-center justify-between gap-3 py-2">
         <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary">
               {videoTypes.includes(lesson.lesson_type) && (
                  <Video className="h-4 w-4" />
               )}

               {['document', 'iframe'].includes(lesson.lesson_type) && (
                  <File className="h-4 w-4" />
               )}

               {lesson.lesson_type === 'text' && (
                  <FileText className="h-4 w-4" />
               )}

               {lesson.lesson_type === 'image' && (
                  <Image className="h-4 w-4" />
               )}
            </div>

            <p>{lesson.title}</p>
         </div>

         {videoTypes.includes(lesson.lesson_type) && (
            <span>{lesson.duration}</span>
         )}
      </div>
   );
};

const QuizRow = ({ quiz }: { quiz: SectionQuiz }) => (
   <div className="flex items-center justify-between gap-3 py-2">
      <div className="flex items-center gap-2">
         <div className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary">
            <FileQuestion className="h-4 w-4" />
         </div>

         <p>{quiz.title}</p>
      </div>

      <span>{quiz.duration}</span>
   </div>
);

const SectionNode = ({
   section,
   allSections,
   index,
   depth,
}: {
   section: CourseSection;
   allSections: CourseSection[];
   index: number;
   depth: number;
}) => {
   const children = orderedChildren(section, allSections);

   return (
      <AccordionItem
         value={section.id.toString()}
         className="overflow-hidden rounded-lg border"
      >
         <AccordionTrigger className="px-4 py-3 text-base hover:no-underline [&[data-state=open]]:!bg-muted">
            {index + 1}. {section.title}
         </AccordionTrigger>
         <AccordionContent className="space-y-1 p-4">
            {children.length > 0 ? (
               children.map((child) => {
                  if (child.type === 'section') {
                     return (
                        <div
                           key={child.key}
                           className="border-l-2 border-border pl-4"
                        >
                           <Accordion type="single" collapsible>
                              <SectionNode
                                 section={child.item}
                                 allSections={allSections}
                                 index={children.indexOf(child)}
                                 depth={depth + 1}
                              />
                           </Accordion>
                        </div>
                     );
                  }

                  return child.type === 'lesson' ? (
                     <LessonRow key={child.key} lesson={child.item} />
                  ) : (
                     <QuizRow key={child.key} quiz={child.item} />
                  );
               })
            ) : (
               <EmptySection />
            )}
         </AccordionContent>
      </AccordionItem>
   );
};

const EmptySection = () => {
   const { props } = usePage<SharedData>();
   const { translate } = props;
   const { frontend } = translate;

   return (
      <div className="px-4 py-3 text-center">
         <p>{frontend.there_is_no_lesson_added}</p>
      </div>
   );
};

const Curriculum = ({ course }: { course: Course }) => {
   const { props } = usePage<SharedData>();
   const { translate } = props;
   const { frontend } = translate;

   const rootSections = course.sections.filter((s) => !s.parent_id);

   return (
      <>
         <h6 className="mb-4 text-xl font-semibold">
            {frontend.course_curriculum}
         </h6>

         <Separator className="my-6" />

         <Accordion
            type="single"
            collapsible
            className="space-y-4"
            defaultValue={
               rootSections.length > 0 ? rootSections[0].id.toString() : ''
            }
         >
            {rootSections.map((section, index) => (
               <SectionNode
                  key={section.id}
                  section={section}
                  allSections={course.sections}
                  index={index}
                  depth={0}
               />
            ))}
         </Accordion>
      </>
   );
};

export default Curriculum;
