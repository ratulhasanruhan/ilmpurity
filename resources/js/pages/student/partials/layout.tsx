import { Form, Link, usePage } from '@inertiajs/react';
import {
   FileQuestion,
   GraduationCap,
   Heart,
   ListFilter,
   LoaderCircle,
   MapPinned,
   Settings as SettingsIcon,
   ShoppingBag,
   UserCircle,
   X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import Tabs from '@/components/tabs';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
   Sheet,
   SheetContent,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet';
import { TabsContent } from '@/components/ui/tabs';
import useScreen from '@/hooks/use-screen';
import LandingLayout from '@/layouts/landing';
import { moduleAvailable, pluginActive } from '@/lib/plugin';
import { logout } from '@/routes';
import { update as studentProfileUpdate } from '@/routes/student/profile';
import { send } from '@/routes/verification';
import TabLists from './tab-lists';

const Layout = ({ children, tab }: { children: ReactNode; tab: string }) => {
   const { screen } = useScreen();
   const [open, setOpen] = useState(false);
   const { props } = usePage<SharedData>();
   const { translate, auth, pluginStatuses } = props;
   const { button } = translate;

   const tabs = useMemo(
      () => [
         ...(moduleAvailable(pluginStatuses, 'Course')
            ? [
                 {
                    id: 'courses',
                    name: button.courses,
                    slug: 'courses',
                    Icon: GraduationCap,
                 },
              ]
            : []),
         ...(moduleAvailable(pluginStatuses, 'Exam')
            ? [
                 {
                    id: 'exams',
                    name: 'Exams',
                    slug: 'exams',
                    Icon: FileQuestion,
                 },
              ]
            : []),
         ...(moduleAvailable(pluginStatuses, 'Store')
            ? [
                 {
                    id: 'products',
                    name: 'Products',
                    slug: 'products',
                    Icon: ShoppingBag,
                 },
              ]
            : []),
         ...(pluginActive(pluginStatuses, 'PhysicalClass')
            ? [
                 {
                    id: 'physical-classes',
                    name: 'Classes',
                    slug: 'physical-classes',
                    Icon: MapPinned,
                 },
              ]
            : []),
         {
            id: 'wishlist',
            name: button.wishlist,
            slug: 'wishlist',
            Icon: Heart,
         },
         {
            id: 'profile',
            name: button.profile,
            slug: 'profile',
            Icon: UserCircle,
         },
         {
            id: 'settings',
            name: button.settings,
            slug: 'settings',
            Icon: SettingsIcon,
         },
      ],
      [button, pluginStatuses],
   );

   return (
      <LandingLayout language={true}>
         <div className="container py-12">
            <Tabs
               value={tab}
               defaultValue={tabs[0].slug}
               className="flex items-start gap-6 lg:gap-10"
            >
               <Card className="sticky top-24 hidden w-full max-w-[270px] border-none p-4 md:block">
                  <TabLists tabs={tabs} />
               </Card>

               <div className="w-full">
                  {!auth.user.email_verified_at && (
                     <div className="mb-6 rounded-md bg-red-50 p-6">
                        {status === 'verification-link-sent' ? (
                           <p className="mb-4 text-center text-sm font-medium text-green-600">
                              A new verification link has been sent to the email
                              address you provided during registration.
                           </p>
                        ) : (
                           <p className="mb-4 text-center text-sm font-medium text-red-500">
                              Your email is not verified yet. Please verify your
                              email address by clicking on the link we just
                              emailed to you.
                           </p>
                        )}

                        <Form {...send.form()}>
                           {({ processing }) => (
                              <div className="flex items-center justify-center gap-4 text-center">
                                 <Button
                                    type="submit"
                                    disabled={processing}
                                    variant="secondary"
                                 >
                                    {processing && (
                                       <LoaderCircle className="h-4 w-4 animate-spin" />
                                    )}
                                    Resend verification email
                                 </Button>

                                 <Link href={logout()} method="post">
                                    <Button>Log out</Button>
                                 </Link>
                              </div>
                           )}
                        </Form>
                     </div>
                  )}

                  {!auth.user.phone && <PhonePrompt />}

                  {tabs.map(({ id, slug }) => (
                     <TabsContent key={id} value={slug} className="m-0">
                        {screen < 768 && (
                           <Sheet open={open} onOpenChange={setOpen}>
                              <SheetTrigger asChild>
                                 <Button size="icon" variant="outline">
                                    <ListFilter className="h-5 w-5" />
                                 </Button>
                              </SheetTrigger>

                              <SheetContent
                                 side="left"
                                 className="flex w-[260px] flex-col gap-0 border-border p-0"
                              >
                                 <SheetHeader className="border-b px-4 py-4 pr-12 text-left">
                                    <SheetTitle className="text-base font-semibold">
                                       Menu
                                    </SheetTitle>
                                 </SheetHeader>
                                 <ScrollArea className="min-h-0 flex-1">
                                    <div className="p-4">
                                       <TabLists tabs={tabs} />
                                    </div>
                                 </ScrollArea>
                              </SheetContent>
                           </Sheet>
                        )}

                        {children}
                     </TabsContent>
                  ))}
               </div>
            </Tabs>
         </div>
      </LandingLayout>
   );
};

/** Asks Google-sign-in users (who skipped the phone field) for a number.
 *  Dismissible — checkout already falls back to whatever is saved here. */
const PhonePrompt = () => {
   const { props } = usePage<SharedData>();
   const [dismissed, setDismissed] = useState(false);
   const [phone, setPhone] = useState('');

   if (dismissed) return null;

   return (
      <Form
         method="post"
         action={studentProfileUpdate.url()}
         className="mb-6"
         onSuccess={() => setDismissed(true)}
      >
         {({ processing, errors }) => (
            <div className="flex flex-col items-center justify-between gap-3 rounded-md border border-blue-200 bg-blue-50 p-4 sm:flex-row">
               <p className="text-sm font-medium text-blue-800">
                  Add your phone number — it's used for payment receipts and
                  order updates.
               </p>
               <div className="flex w-full items-center gap-2 sm:w-auto">
                  <Input
                     type="tel"
                     name="phone"
                     value={phone}
                     onChange={(e) => setPhone(e.target.value)}
                     placeholder="+8801XXXXXXXXX"
                     className="h-9 bg-white sm:w-48"
                     pattern="^\+?[0-9]{10,15}$"
                     required
                  />
                  <Button
                     type="submit"
                     size="sm"
                     disabled={processing}
                     className="shrink-0"
                  >
                     {processing && (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                     )}
                     Save
                  </Button>
                  <button
                     type="button"
                     aria-label="Dismiss"
                     onClick={() => setDismissed(true)}
                     className="shrink-0 text-blue-400 hover:text-blue-600"
                  >
                     <X className="h-4 w-4" />
                  </button>
               </div>
               {errors.phone && (
                  <p className="w-full text-xs text-red-600">{errors.phone}</p>
               )}
            </div>
         )}
      </Form>
   );
};

export default Layout;
