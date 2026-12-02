import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Editor } from '@/components/rich-editor';
import { Button } from '@/components/ui/button';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from '@/components/ui/dialog';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { details, update } from '@/routes/exams';
import { Form, Link, router, useForm, usePage } from '@inertiajs/react';
import {
   AlertTriangle,
   ChevronDown,
   HelpCircle,
   ListChecks,
   ShieldAlert,
   Target,
   XCircle,
} from 'lucide-react';
import { useState } from 'react';

const STATUS_CONFIG = {
   published: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20',
      dot: 'bg-emerald-500',
      ping: 'bg-emerald-400',
   },
   draft: {
      bg: 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20 hover:bg-slate-100 dark:hover:bg-slate-500/20',
      dot: 'bg-slate-500',
      ping: 'bg-slate-400',
   },
   archived: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20',
      dot: 'bg-rose-500',
      ping: 'bg-rose-400',
   },
};

interface RequirementsDialogProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   trigger?: React.ReactNode;
   validationMessages: string[];
   counts: ExamApprovalValidation['counts'];
}

/**
 * The minimum-requirements checklist. Rendered without a trigger when opened
 * programmatically (Administrative mode's "Published" dropdown item), or with
 * one when it's the standalone CTA (Collaborative mode).
 */
const ExamRequirementsDialog = ({
   open,
   onOpenChange,
   trigger,
   validationMessages,
   counts,
}: RequirementsDialogProps) => (
   <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-125">
         <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
               <ShieldAlert className="h-5 w-5 text-amber-500" />
               Exam Approval Status
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
               Review the current status and checklist items required for
               submission.
            </p>
         </DialogHeader>

         <div className="space-y-6 pt-4">
            <div className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-destructive">
               <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
               <div>
                  <h4 className="mb-1 text-sm leading-none font-semibold">
                     This exam needs attention before it can be approved
                  </h4>
                  <p className="text-xs text-destructive/90">
                     Please resolve the requirements below before submitting the
                     exam.
                  </p>
               </div>
            </div>

            <div className="space-y-2.5">
               <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Pending Requirements
               </h4>
               <div className="max-h-40 space-y-2 overflow-y-auto pr-1">
                  {validationMessages.map((message, index) => (
                     <div
                        key={index}
                        className="flex items-start gap-2.5 rounded-lg border bg-card p-3 text-sm text-foreground shadow-sm"
                     >
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                        <span className="leading-snug">{message}</span>
                     </div>
                  ))}
               </div>
            </div>

            <div className="space-y-3">
               <h4 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Exam Content Summary
               </h4>
               <div className="grid grid-cols-3 gap-3">
                  <div className="flex items-center gap-3 rounded-xl border bg-muted/10 p-3">
                     <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <HelpCircle className="h-4 w-4" />
                     </div>
                     <div>
                        <p className="text-xs font-medium text-muted-foreground">
                           Questions
                        </p>
                        <p className="text-base font-bold">
                           {counts.questions_count}
                        </p>
                     </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border bg-muted/10 p-3">
                     <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <Target className="h-4 w-4" />
                     </div>
                     <div>
                        <p className="text-xs font-medium text-muted-foreground">
                           Outcomes
                        </p>
                        <p className="text-base font-bold">
                           {counts.outcomes_count}
                        </p>
                     </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border bg-muted/10 p-3">
                     <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <ListChecks className="h-4 w-4" />
                     </div>
                     <div>
                        <p className="text-xs font-medium text-muted-foreground">
                           Requirements
                        </p>
                        <p className="text-base font-bold">
                           {counts.requirements_count}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </DialogContent>
   </Dialog>
);

const ExamUpdateHeader = () => {
   const [open, setOpen] = useState(false);
   const { data, setData } = useForm({ feedback: '' });
   const { props } = usePage<ExamUpdateProps>();

   const user = props.auth.user;
   const { exam, approvalStatus } = props;
   const { approve_able, validation_messages, counts } = approvalStatus;
   const isAdministrativeMode = props.system?.sub_type === 'administrative';

   const allStatuses = ['draft', 'published', 'archived'];
   const otherStatuses = allStatuses.filter((s) => s !== exam.status);

   const statusConfig =
      STATUS_CONFIG[exam.status as keyof typeof STATUS_CONFIG] ||
      STATUS_CONFIG.draft;

   const statusBadgeClass = cn(
      'border px-3 py-1.5 text-xs font-semibold capitalize shadow-sm transition-all',
      statusConfig.bg,
   );

   return (
      <div className="flex flex-wrap items-center gap-4 md:gap-6">
         <Button>
            <Link href={details({ slug: exam.slug, id: exam.id })}>
               View Exam
            </Link>
         </Button>

         {isAdministrativeMode && user.role !== 'instructor' ? (
            <>
               {/* Administrative Mode: Draft/Published dropdown — always
                  available. Draft is unrestricted; selecting Published is
                  gated by the minimum requirements below. */}
               <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                     <Button type="button" className={statusBadgeClass}>
                        <span className="relative flex h-2 w-2">
                           <span
                              className={cn(
                                 'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
                                 statusConfig.ping,
                              )}
                           ></span>
                           <span
                              className={cn(
                                 'relative inline-flex h-2 w-2 rounded-full',
                                 statusConfig.dot,
                              )}
                           ></span>
                        </span>
                        {exam.status}
                        <ChevronDown className="ml-0.5 h-3.5 w-3.5 opacity-60" />
                     </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                     <DropdownMenuItem
                        className="cursor-pointer capitalize"
                        onSelect={() =>
                           router.post(update(exam.id), {
                              tab: 'status',
                              status: 'draft',
                           })
                        }
                     >
                        Draft
                     </DropdownMenuItem>
                     <DropdownMenuItem
                        className="cursor-pointer capitalize"
                        onSelect={() => {
                           if (!approve_able) {
                              setOpen(true);

                              return;
                           }

                           router.post(update(exam.id), {
                              tab: 'status',
                              status: 'published',
                           });
                        }}
                     >
                        Published
                     </DropdownMenuItem>
                  </DropdownMenuContent>
               </DropdownMenu>

               {!approve_able && (
                  <ExamRequirementsDialog
                     open={open}
                     onOpenChange={setOpen}
                     validationMessages={validation_messages}
                     counts={counts}
                  />
               )}
            </>
         ) : (
            <>
               {/* Static status badge */}
               <Button
                  className={cn(
                     'capitalize',
                     exam.status === 'published'
                        ? 'bg-green-500 hover:bg-green-600'
                        : exam.status === 'archived'
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-gray-500 hover:bg-gray-600',
                  )}
                  disabled
               >
                  {exam.status}
               </Button>

               {approve_able ? (
                  <>
                     {!isAdministrativeMode &&
                        user.role === 'instructor' &&
                        exam.status !== 'published' && (
                           <Button
                              onClick={() =>
                                 router.post(update(exam.id), {
                                    tab: 'status',
                                    status: 'published',
                                 })
                              }
                           >
                              Submit for Review
                           </Button>
                        )}

                     {!isAdministrativeMode && user.role === 'admin' && (
                        <Dialog
                           open={open}
                           onOpenChange={(next) => {
                              setOpen(next);

                              if (!next) {
                                 setData('feedback', '');
                              }
                           }}
                        >
                           <DialogTrigger asChild>
                              <Button className="capitalize">
                                 Change Status
                              </Button>
                           </DialogTrigger>
                           <DialogContent>
                              <DialogHeader>
                                 <DialogTitle>Change Exam Status</DialogTitle>
                              </DialogHeader>
                              <Form
                                 {...update.form(exam.id)}
                                 transform={(formData) => ({
                                    ...formData,
                                    tab: 'status',
                                    feedback: data.feedback,
                                 })}
                                 options={{ preserveScroll: true }}
                                 onSuccess={() => {
                                    setData('feedback', '');
                                    setOpen(false);
                                 }}
                                 className="space-y-4"
                              >
                                 {({ errors, processing }) => (
                                    <>
                                       <div>
                                          <Label>Status</Label>
                                          <Select required name="status">
                                             <SelectTrigger>
                                                <SelectValue placeholder="Select status" />
                                             </SelectTrigger>
                                             <SelectContent>
                                                {otherStatuses.map((s) => (
                                                   <SelectItem
                                                      key={s}
                                                      value={s}
                                                      className="capitalize"
                                                   >
                                                      {s}
                                                   </SelectItem>
                                                ))}
                                             </SelectContent>
                                          </Select>
                                          <InputError message={errors.status} />
                                       </div>

                                       <div className="pb-6">
                                          <Label>
                                             Feedback{' '}
                                             <span className="text-gray-500">
                                                (Optional)
                                             </span>
                                          </Label>
                                          <Editor
                                             ssr={true}
                                             output="html"
                                             placeholder={{
                                                paragraph:
                                                   'Enter feedback for instructor...',
                                                imageCaption:
                                                   'Enter image caption...',
                                             }}
                                             contentMinHeight={256}
                                             contentMaxHeight={640}
                                             initialContent={data.feedback}
                                             onContentChange={(value) =>
                                                setData(
                                                   'feedback',
                                                   value as string,
                                                )
                                             }
                                          />
                                          <InputError
                                             message={errors.feedback}
                                          />
                                       </div>

                                       <LoadingButton
                                          loading={processing}
                                          className="w-full"
                                       >
                                          Update Status
                                       </LoadingButton>
                                    </>
                                 )}
                              </Form>
                           </DialogContent>
                        </Dialog>
                     )}
                  </>
               ) : (
                  /* Requirements / Validation Messages Dialog — Collaborative
                     mode's standalone CTA. Administrative mode's equivalent
                     lives next to its dropdown above. */
                  <ExamRequirementsDialog
                     open={open}
                     onOpenChange={setOpen}
                     trigger={
                        <Button
                           variant="outline"
                           className="border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-500/30 dark:text-amber-400 dark:hover:bg-amber-950/20"
                        >
                           <AlertTriangle className="mr-1.5 h-4 w-4" />
                           Submit for Approval
                        </Button>
                     }
                     validationMessages={validation_messages}
                     counts={counts}
                  />
               )}
            </>
         )}
      </div>
   );
};

export default ExamUpdateHeader;
