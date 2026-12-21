import LiveClassStatus from '@/components/live-class-status';
import { Renderer } from '@/components/rich-editor';
import Tabs from '@/components/tabs';
import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { moduleAvailable } from '@/lib/plugin';
import courseRoute from '@/routes/course';
import { show as studentCourseShow } from '@/routes/student/course';
import { Link, router, usePage } from '@inertiajs/react';
import { format, parseISO } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';

import Lesson from './lesson';
import Quiz from './quiz';

interface ContentListProps {
   completedContents: CompletedContent[];
   courseCompletion: {
      percentage: string;
      totalContents: number;
      completedContents: number;
   };
}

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

const renderSection = (
   section: CourseSection,
   index: number,
   allSections: CourseSection[],
   completedContents: CompletedContent[],
   activePath: Set<number>,
) => {
   const children = orderedChildren(section, allSections);

   return (
      <AccordionItem
         key={section.id}
         value={section.id.toString()}
         className="overflow-hidden rounded-lg border"
      >
         <AccordionTrigger className="px-4 py-3 text-base hover:no-underline [&[data-state=open]]:!bg-muted">
            {index + 1}. {section.title}
         </AccordionTrigger>
         <AccordionContent className="space-y-2 p-2">
            {children.length > 0 ? (
               children.map((child) => {
                  if (child.type === 'section') {
                     return (
                        <div
                           key={child.key}
                           className="border-l-2 border-border pl-3"
                        >
                           <Accordion
                              type="single"
                              collapsible
                              defaultValue={
                                 activePath.has(child.item.id)
                                    ? child.item.id.toString()
                                    : undefined
                              }
                           >
                              {renderSection(
                                 child.item,
                                 children.indexOf(child),
                                 allSections,
                                 completedContents,
                                 activePath,
                              )}
                           </Accordion>
                        </div>
                     );
                  }

                  return child.type === 'lesson' ? (
                     <Lesson
                        key={child.key}
                        lesson={child.item}
                        completed={completedContents}
                     />
                  ) : (
                     <Quiz
                        key={child.key}
                        quiz={child.item}
                        completed={completedContents}
                     />
                  );
               })
            ) : (
               <div className="px-4 py-3 text-center">
                  <p>There is no lesson added</p>
               </div>
            )}
         </AccordionContent>
      </AccordionItem>
   );
};

const ContentList = ({
   completedContents,
   courseCompletion,
}: ContentListProps) => {
   const { props } = usePage<CoursePlayerProps>();
   const {
      course,
      zoomConfig,
      section,
      watchHistory,
      translate,
      direction,
      pluginStatuses,
   } = props;
   const { button, common } = translate;
   const certificationEnabled = moduleAvailable(
      pluginStatuses,
      'Certification',
   );

   // Get live classes from course data
   const liveClasses = course.live_classes || [];

   const allSections = props.course.sections;
   const rootSections = allSections.filter((s) => !s.parent_id);

   // Chain of ancestor section ids for the currently playing section, so
   // every accordion level containing it can auto-expand.
   const activePath = new Set<number>();
   let cursor: CourseSection | undefined = section;
   let guard = 0;
   while (cursor && guard++ < 50) {
      activePath.add(cursor.id);
      cursor = allSections.find((s) => s.id === cursor!.parent_id);
   }

   const activeRoot = rootSections.find((s) => activePath.has(s.id));

   // Get the last content based on current_watching_type
   let lastContent;

   if (watchHistory.current_watching_type === 'lesson') {
      lastContent = allSections
         .flatMap((s) => s.section_lessons)
         .find(
            (lesson) => lesson.id === watchHistory.current_watching_id,
         );
   } else {
      lastContent = allSections
         .flatMap((s) => s.section_quizzes)
         .find(
            (quiz) => quiz.id === watchHistory.current_watching_id,
         );
   }

   const finishCourseHandler = () => {
      router.get(courseRoute.play.finish(watchHistory.id));
   };

   return (
      <div className="relative h-full md:h-[calc(100vh-60px)]">
         <Tabs defaultValue="lessons" className="w-full">
            <TabsList className="h-12 w-full">
               <TabsTrigger
                  value="lessons"
                  className="h-10 w-full cursor-pointer"
               >
                  {button.lessons}
               </TabsTrigger>
               <TabsTrigger
                  value="live-classes"
                  className="h-10 w-full cursor-pointer"
               >
                  {button.live_classes}
               </TabsTrigger>
            </TabsList>

            <ScrollArea className="h-[calc(100vh-48px)] md:h-[calc(100vh-108px)]">
               <TabsContent dir={direction} value="lessons" className="mt-0">
                  <CardHeader className="px-4 py-6 text-center">
                     <div className="w-full space-y-1">
                        <p className="flex items-center text-xs font-medium text-muted-foreground">
                           <span>{courseCompletion.percentage}%</span>
                           <span>
                              {common.completed}{' '}
                              {courseCompletion.completedContents}/
                              {courseCompletion.totalContents}
                           </span>
                        </p>

                        <Progress
                           value={Number(courseCompletion.percentage)}
                           className="h-1 [&>div]:bg-secondary-foreground"
                        />
                     </div>
                  </CardHeader>

                  <Separator />

                  {section ? (
                     <Accordion
                        type="single"
                        collapsible
                        // type="multiple"
                        className="space-y-4 px-4 py-6"
                        defaultValue={(
                           activeRoot ?? section
                        ).id.toString()}
                     >
                        {rootSections.map((section, ind) =>
                           renderSection(
                              section,
                              ind,
                              allSections,
                              completedContents,
                              activePath,
                           ),
                        )}

                        {watchHistory.completion_date ? (
                           certificationEnabled ? (
                              <div>
                                 <Link
                                    href={studentCourseShow({
                                       id: course.id,
                                       tab: 'certificate',
                                    })}
                                 >
                                    <Button
                                       className="w-full"
                                       variant="secondary"
                                       size="lg"
                                       disabled={
                                          courseCompletion.percentage !==
                                          '100.00'
                                       }
                                    >
                                       Course Certificate
                                    </Button>
                                 </Link>
                              </div>
                           ) : null
                        ) : (
                           <div>
                              {!watchHistory.next_watching_id ? (
                                 <Button
                                    className="w-full"
                                    variant="secondary"
                                    size="lg"
                                    onClick={finishCourseHandler}
                                 >
                                    Finish Course
                                 </Button>
                              ) : (
                                 <Button
                                    className="w-full"
                                    variant="secondary"
                                    size="lg"
                                    disabled
                                 >
                                    Finish Course
                                 </Button>
                              )}
                           </div>
                        )}
                     </Accordion>
                  ) : (
                     <div className="p-6 text-center">
                        <p>There is no section added</p>
                     </div>
                  )}
               </TabsContent>
               <TabsContent value="live-classes" className="mt-0">
                  <div className="space-y-4 p-4">
                     {liveClasses.length <= 0 ? (
                        <Card className="p-8 text-center">
                           <Calendar className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                           <h3 className="mb-2 text-lg font-medium">
                              No Live Classes Scheduled
                           </h3>
                           <p className="text-gray-500">
                              Schedule your first live class to get started.
                           </p>
                        </Card>
                     ) : (
                        liveClasses.map((liveClass) => {
                           return (
                              <Card
                                 key={liveClass.id}
                                 className="space-y-4 p-4"
                              >
                                 <p className="text-base font-medium">
                                    {liveClass.class_topic}
                                 </p>

                                 <div className="flex items-center justify-between gap-2">
                                    <div className="space-y-3 text-sm text-muted-foreground">
                                       <div className="flex items-center gap-2">
                                          <Clock className="h-4 w-4" />
                                          <span>
                                             {format(
                                                parseISO(
                                                   liveClass.class_date_and_time,
                                                ),
                                                'p',
                                             )}
                                          </span>
                                       </div>
                                       <div className="flex items-center gap-2">
                                          <Calendar className="h-4 w-4" />
                                          <span>
                                             {format(
                                                parseISO(
                                                   liveClass.class_date_and_time,
                                                ),
                                                'PPP',
                                             )}
                                          </span>
                                       </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                       <LiveClassStatus
                                          courseId={course.id}
                                          liveClass={liveClass}
                                          zoomConfig={zoomConfig}
                                       />
                                    </div>
                                 </div>

                                 {liveClass.class_note && (
                                    <Accordion
                                       type="single"
                                       collapsible
                                       className="w-full"
                                    >
                                       <AccordionItem
                                          value="item-1"
                                          className="overflow-hidden rounded-lg border-none bg-muted"
                                       >
                                          <AccordionTrigger className="[&[data-state=open]]:!bg-secondary-100er px-3 py-1.5 text-sm font-normal hover:no-underline">
                                             Class Note
                                          </AccordionTrigger>
                                          <AccordionContent className="p-3">
                                             <Renderer
                                                value={liveClass.class_note}
                                             />
                                          </AccordionContent>
                                       </AccordionItem>
                                    </Accordion>
                                 )}
                              </Card>
                           );
                        })
                     )}
                  </div>
               </TabsContent>
            </ScrollArea>
         </Tabs>
      </div>
   );
};

export default ContentList;
