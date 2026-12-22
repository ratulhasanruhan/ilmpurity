import {
   Sidebar,
   SidebarInset,
   SidebarProvider,
} from '@/components/ui/sidebar';
import Footer from '@/layouts/footer/index';
import Main from '@/layouts/main';
import { getCompletedContents, getCourseCompletion } from '@/lib/utils';
import { useEffect, useState } from 'react';
import Navbar from './layout/navbar';
import ContentList from './partials/content-list';
import ContentSummery from './partials/content-summery';
import LessonControl from './partials/lesson-control';
import LessonViewer from './partials/lesson-viewer';
import QuizViewer from './partials/quiz-viewer';

const Index = (props: CoursePlayerProps) => {
   const { type, watching, watchHistory, direction } = props;
   const [sidebarWidth, setSidebarWidth] = useState(
      'calc(var(--spacing) * 100)',
   );

   const completed = getCompletedContents(watchHistory);
   const completion = getCourseCompletion(props.course, completed);

   useEffect(() => {
      const handleResize = () => {
         if (window.innerWidth < 880) {
            setSidebarWidth('calc(var(--spacing) * 70)'); // Mobile
         } else if (window.innerWidth < 1024) {
            setSidebarWidth('calc(var(--spacing) * 80)'); // Tablet
         } else {
            setSidebarWidth('calc(var(--spacing) * 100)'); // Desktop
         }
      };

      // Set initial value
      handleResize();

      // Add event listener
      window.addEventListener('resize', handleResize);

      // Cleanup
      return () => window.removeEventListener('resize', handleResize);
   }, []);

   return (
      <SidebarProvider
         className="flex-col"
         style={
            {
               '--sidebar-width': sidebarWidth,
            } as React.CSSProperties
         }
      >
         <Navbar />

         <div className="flex w-full flex-row-reverse">
            <Sidebar
               side={direction === 'rtl' ? 'left' : 'right'}
               className="top-[60px] shadow-lg"
            >
               <ContentList
                  completedContents={completed}
                  courseCompletion={completion}
               />
            </Sidebar>

            <SidebarInset>
               <Main>
                  {type === 'lesson' ? (
                     <>
                        <LessonViewer
                           key={watching.id}
                           lesson={watching as SectionLesson}
                        />
                        {props.tutorSlug &&
                           (watching as SectionLesson).lesson_type === 'video' && (
                              <div className="flex justify-center py-4">
                                 <a
                                    href={`/tutoring/tutors/${props.tutorSlug}`}
                                    className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                                 >
                                    Book Now — 1-to-1 session with this instructor
                                 </a>
                              </div>
                           )}
                        <LessonControl />
                        <ContentSummery />
                     </>
                  ) : (
                     <>
                        <QuizViewer quiz={watching as SectionQuiz} />
                        <LessonControl />
                     </>
                  )}

                  <Footer />
               </Main>
            </SidebarInset>
         </div>
      </SidebarProvider>
   );
};

export default Index;
