import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { submit } from '@/routes/tutoring/profile';
import { show } from '@/routes/tutoring/tutors';
import { Link, router } from '@inertiajs/react';
import { CheckCircle2, Circle } from 'lucide-react';
import { useState } from 'react';

const MESSAGES: Record<TutorProfileEditorProps['status'], string> = {
   draft: 'Finish the checklist, then send your profile for review.',
   pending:
      'Your profile is with our team. We will email you as soon as it has been reviewed. You cannot edit it until then.',
   approved:
      'Your profile is live. Changes you save here are visible to students straight away.',
   rejected:
      'Your profile needs changes before it can go live. Update it and send it again.',
   suspended:
      'Your profile is suspended and hidden from students. Contact the site administrator.',
};

const ReviewSection = ({
   status,
   slug,
   rejectionReason,
   completeness,
   applicationsOpen,
}: Pick<
   TutorProfileEditorProps,
   'status' | 'slug' | 'rejectionReason' | 'completeness' | 'applicationsOpen'
>) => {
   const [sending, setSending] = useState(false);
   const missing = Object.entries(completeness.missing);
   const canSubmit =
      (status === 'draft' || status === 'rejected') &&
      missing.length === 0 &&
      applicationsOpen;

   return (
      <Card>
         <CardHeader>
            <CardTitle className="text-base">Review and submit</CardTitle>
         </CardHeader>
         <CardContent className="space-y-5">
            <p className="text-sm" role="status">
               {MESSAGES[status]}
            </p>

            {status === 'rejected' && rejectionReason && (
               <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm">
                  <p className="font-medium">Why it was not approved</p>
                  <p>{rejectionReason}</p>
               </div>
            )}

            {!applicationsOpen && status !== 'approved' && (
               <p className="text-sm text-muted-foreground">
                  New tutor applications are paused right now.
               </p>
            )}

            <div>
               <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">Profile strength</span>
                  <span>{completeness.percent}%</span>
               </div>
               <div
                  className="h-2 overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-valuenow={completeness.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
               >
                  <div
                     className="h-full bg-primary"
                     style={{ width: `${completeness.percent}%` }}
                  />
               </div>
            </div>

            {missing.length > 0 ? (
               <ul className="space-y-1.5 text-sm">
                  {missing.map(([key, label]) => (
                     <li
                        key={key}
                        className="flex items-center gap-2 text-muted-foreground"
                     >
                        <Circle className="h-4 w-4" />
                        {label}
                     </li>
                  ))}
               </ul>
            ) : (
               <p className="flex items-center gap-2 text-sm text-green-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Everything required is filled in.
               </p>
            )}

            <div className="flex flex-wrap gap-3">
               {(status === 'draft' || status === 'rejected') && (
                  <Button
                     type="button"
                     disabled={!canSubmit || sending}
                     onClick={() => {
                        setSending(true);
                        router.post(
                           submit.url(),
                           {},
                           {
                              preserveScroll: true,
                              onFinish: () => setSending(false),
                           },
                        );
                     }}
                  >
                     Send for review
                  </Button>
               )}
               <Button type="button" variant="outline" asChild>
                  <Link href={show.url(slug)}>Preview public profile</Link>
               </Button>
            </div>
         </CardContent>
      </Card>
   );
};

export default ReviewSection;
