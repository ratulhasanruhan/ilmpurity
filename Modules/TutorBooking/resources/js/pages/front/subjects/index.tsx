import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import LandingLayout from '@/layouts/landing';
import { store } from '@/routes/tutoring/subject-requests';
import { show } from '@/routes/tutoring/subjects';
import { Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';

const Subjects = () => {
   const { categories, auth } = usePage<TutoringSubjectsPageProps>().props;

   const form = useForm({
      name: '',
      email: '',
      subject_name: '',
      details: '',
   });

   const submit = (event: FormEvent) => {
      event.preventDefault();
      form.post(store.url(), {
         preserveScroll: true,
         onSuccess: () => form.reset(),
      });
   };

   return (
      <div className="container py-8">
         <h1 className="mb-2 text-2xl font-bold">Browse by subject</h1>
         <p className="mb-8 text-sm text-muted-foreground">
            Pick a subject to see the tutors who teach it.
         </p>

         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
               <Card key={category.slug}>
                  <CardHeader>
                     <CardTitle className="text-base">
                        {category.name}
                     </CardTitle>
                  </CardHeader>
                  <CardContent>
                     <ul className="space-y-1.5">
                        {category.subjects.map((subject) => (
                           <li key={subject.slug}>
                              <Link
                                 href={show.url(subject.slug)}
                                 className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-muted"
                              >
                                 <span>{subject.name}</span>
                                 <span className="text-xs text-muted-foreground">
                                    {subject.tutors_count} tutor
                                    {subject.tutors_count === 1 ? '' : 's'}
                                 </span>
                              </Link>
                           </li>
                        ))}
                     </ul>
                  </CardContent>
               </Card>
            ))}
         </div>

         <Card className="mx-auto mt-12 max-w-2xl">
            <CardHeader>
               <CardTitle className="text-base">
                  Can't find your subject?
               </CardTitle>
            </CardHeader>
            <CardContent>
               <form onSubmit={submit} className="space-y-4">
                  {!auth.user && (
                     <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                           <Label htmlFor="request-name">Your name</Label>
                           <Input
                              id="request-name"
                              value={form.data.name}
                              onChange={(event) =>
                                 form.setData('name', event.target.value)
                              }
                           />
                           <InputError message={form.errors.name} />
                        </div>
                        <div className="space-y-1.5">
                           <Label htmlFor="request-email">Email</Label>
                           <Input
                              id="request-email"
                              type="email"
                              value={form.data.email}
                              onChange={(event) =>
                                 form.setData('email', event.target.value)
                              }
                           />
                           <InputError message={form.errors.email} />
                        </div>
                     </div>
                  )}

                  <div className="space-y-1.5">
                     <Label htmlFor="request-subject">Subject</Label>
                     <Input
                        id="request-subject"
                        value={form.data.subject_name}
                        onChange={(event) =>
                           form.setData('subject_name', event.target.value)
                        }
                     />
                     <InputError message={form.errors.subject_name} />
                  </div>

                  <div className="space-y-1.5">
                     <Label htmlFor="request-details">
                        Anything we should know? (optional)
                     </Label>
                     <Textarea
                        id="request-details"
                        rows={3}
                        value={form.data.details}
                        onChange={(event) =>
                           form.setData('details', event.target.value)
                        }
                     />
                     <InputError message={form.errors.details} />
                  </div>

                  <LoadingButton
                     type="submit"
                     loading={form.processing}
                     disabled={form.processing}
                  >
                     Request this subject
                  </LoadingButton>
               </form>
            </CardContent>
         </Card>
      </div>
   );
};

Subjects.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Subjects;
