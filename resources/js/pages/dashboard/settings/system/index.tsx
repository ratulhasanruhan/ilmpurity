import { usePage } from '@inertiajs/react';
import { HelpCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import Breadcrumbs from '@/components/breadcrumbs';
import Tabs from '@/components/tabs';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SystemMode from '@/frontend/components/system-mode';
import DashboardLayout from '@/layouts/dashboard/layout';
import Footer from './partials/footer';
import Navbar from './partials/navbar';
import Style from './partials/style';
import Website from './partials/website';

export interface SystemProps extends SharedData {
   system: Settings<SystemFields>;
}

const System = () => {
   const { props } = usePage<SharedData>();
   const { translate } = props;
   const { settings, button } = translate;

   return (
      <>
         <Breadcrumbs
            title={settings.system_settings}
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Settings' },
               { title: 'System Settings' },
            ]}
            className="mb-4"
         />

         <Tabs defaultValue="website" className="md:px-3">
            <div className="flex flex-col-reverse justify-between gap-5 md:flex-row md:items-center">
               <div className="overflow-x-auto overflow-y-hidden">
                  <TabsList className="h-13 px-2">
                     <TabsTrigger
                        value="website"
                        className="h-10 cursor-pointer px-6"
                     >
                        {button.website}
                     </TabsTrigger>
                     <TabsTrigger
                        value="navbar"
                        className="h-10 cursor-pointer px-6"
                     >
                        {button.navbar}
                     </TabsTrigger>
                     <TabsTrigger
                        value="footer"
                        className="h-10 cursor-pointer px-6"
                     >
                        {button.footer}
                     </TabsTrigger>
                     <TabsTrigger
                        value="style"
                        className="h-10 cursor-pointer px-6"
                     >
                        {button.style}
                     </TabsTrigger>
                  </TabsList>
               </div>

               <div className="flex flex-row-reverse items-center justify-end gap-3 md:flex-row md:justify-start">
                  <Dialog>
                     <DialogTrigger asChild>
                        <button className="cursor-pointer text-yellow-500 hover:text-foreground">
                           <HelpCircle className="h-5 w-5" />
                        </button>
                     </DialogTrigger>
                     <DialogContent>
                        <ScrollArea className="max-h-[calc(100vh-80px)]">
                           <DialogHeader>
                              <DialogTitle>System Mode</DialogTitle>
                           </DialogHeader>
                           <div className="space-y-4 pt-4">
                              <div className="rounded-md border border-orange-200 bg-orange-50 p-4">
                                 <p className="text-sm leading-relaxed text-gray-700">
                                    <span className="mb-1 block font-medium text-orange-600">
                                       Collaborative Mode:
                                    </span>
                                    Enable a collaborative platform where
                                    qualified users can become instructors and
                                    create their own courses. The platform
                                    administrator will receive a percentage of
                                    revenue from each instructor's course sales.
                                 </p>
                              </div>
                              <div className="rounded-md border border-orange-200 bg-orange-50 p-4">
                                 <p className="text-sm leading-relaxed text-gray-700">
                                    <span className="mb-1 block font-medium text-orange-600">
                                       Administrative Mode:
                                    </span>
                                    Centralize course management where only
                                    administrators can create and publish
                                    educational content. Students can enroll in
                                    these official courses, with all revenue
                                    flowing directly to the platform
                                    administration.
                                 </p>
                              </div>
                           </div>
                        </ScrollArea>
                     </DialogContent>
                  </Dialog>
                  <SystemMode />
               </div>
            </div>

            <TabsContent value="website">
               <Website />
            </TabsContent>
            <TabsContent value="navbar">
               <Navbar />
            </TabsContent>
            <TabsContent value="footer">
               <Footer />
            </TabsContent>
            <TabsContent value="style">
               <Style />
            </TabsContent>
         </Tabs>
      </>
   );
};

System.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default System;
