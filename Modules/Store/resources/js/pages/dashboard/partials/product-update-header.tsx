import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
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
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import productRoutes from '@/routes/product';
import { details } from '@/routes/products';
import { Form, Link, router, useForm, usePage } from '@inertiajs/react';
import {
   AlertTriangle,
   BadgeCheck,
   ChevronDown,
   Eye,
   Send,
   ShieldAlert,
   XCircle,
} from 'lucide-react';
import { useState } from 'react';

const STATUS_CONFIG = {
   approved: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20',
      dot: 'bg-emerald-500',
      ping: 'bg-emerald-400',
   },
   published: {
      bg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20',
      dot: 'bg-emerald-500',
      ping: 'bg-emerald-400',
   },
   pending: {
      bg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/20',
      dot: 'bg-amber-500',
      ping: 'bg-amber-400',
   },
   rejected: {
      bg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 hover:bg-rose-100 dark:hover:bg-rose-500/20',
      dot: 'bg-rose-500',
      ping: 'bg-rose-400',
   },
   draft: {
      bg: 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20 hover:bg-slate-100 dark:hover:bg-slate-500/20',
      dot: 'bg-slate-500',
      ping: 'bg-slate-400',
   },
};

const StatusDots = ({
   status,
   config,
}: {
   status: string;
   config: (typeof STATUS_CONFIG)[keyof typeof STATUS_CONFIG];
}) => (
   <>
      <span className="relative flex h-2 w-2">
         <span
            className={cn(
               'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
               config.ping,
            )}
         ></span>
         <span
            className={cn(
               'relative inline-flex h-2 w-2 rounded-full',
               config.dot,
            )}
         ></span>
      </span>
      {status === 'approved' ? 'published' : status}
      <ChevronDown className="ml-0.5 h-3.5 w-3.5 opacity-60" />
   </>
);

interface RequirementsDialogProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   trigger?: React.ReactNode;
   validationMessages: string[];
}

/**
 * The minimum-requirements checklist. Rendered without a trigger when opened
 * programmatically (Administrative mode's "Published" dropdown item), or with
 * one when it's the standalone CTA (Collaborative mode).
 */
const ProductRequirementsDialog = ({
   open,
   onOpenChange,
   trigger,
   validationMessages,
}: RequirementsDialogProps) => (
   <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[500px]">
         <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
               <ShieldAlert className="h-5 w-5 text-amber-500" />
               Approval Requirements
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
               Resolve the following before submitting the product for review.
            </p>
         </DialogHeader>

         <div className="space-y-2.5 pt-2">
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
      </DialogContent>
   </Dialog>
);

const ProductUpdateHeader = () => {
   const [open, setOpen] = useState(false);
   const { props } = usePage<ProductUpdateProps>();
   const user = props.auth.user;
   const { product, approvalStatus } = props;
   const statuses = props.statuses.filter(
      (status) => status !== product.status,
   );
   const { approve_able, validation_messages } = approvalStatus;
   const isAdministrativeMode = props.system?.sub_type === 'administrative';

   const { data, setData } = useForm({ feedback: '' });

   const statusConfig =
      STATUS_CONFIG[product.status as keyof typeof STATUS_CONFIG] ||
      STATUS_CONFIG.draft;

   const statusBadgeClass = cn(
      'border px-3 py-1.5 text-xs font-semibold capitalize shadow-sm transition-all',
      statusConfig.bg,
   );

   return (
      <div className="flex flex-wrap items-center gap-4 md:gap-6">
         <Button variant="outline" asChild>
            <Link
               href={details({
                  slug: product.slug,
                  id: product.id,
               })}
            >
               <Eye className="mr-1.5 h-4 w-4" />
               Preview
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
                        <StatusDots
                           status={product.status}
                           config={statusConfig}
                        />
                     </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                     <DropdownMenuItem
                        className="cursor-pointer capitalize"
                        onSelect={() =>
                           router.put(
                              productRoutes.status({ id: product.id }),
                              { status: 'draft' },
                           )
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

                           router.put(
                              productRoutes.status({ id: product.id }),
                              { status: 'approved' },
                           );
                        }}
                     >
                        Published
                     </DropdownMenuItem>
                  </DropdownMenuContent>
               </DropdownMenu>

               {!approve_able && (
                  <ProductRequirementsDialog
                     open={open}
                     onOpenChange={setOpen}
                     validationMessages={validation_messages}
                  />
               )}
            </>
         ) : approve_able && user.role !== 'instructor' ? (
            /* Collaborative Admin: approval dialog */
            <Dialog open={open} onOpenChange={setOpen}>
               <DialogTrigger asChild>
                  <Button type="button" className={statusBadgeClass}>
                     <StatusDots
                        status={product.status}
                        config={statusConfig}
                     />
                  </Button>
               </DialogTrigger>
               <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                     <DialogTitle className="flex items-center gap-2 text-xl font-bold">
                        <BadgeCheck className="h-5 w-5 text-primary" />
                        Update Approval Status
                     </DialogTitle>
                     <p className="text-sm text-muted-foreground">
                        Change the status of this product and provide optional
                        feedback.
                     </p>
                  </DialogHeader>

                  <Form
                     {...productRoutes.status.form(product.id)}
                     transform={(formData) => ({
                        ...formData,
                        feedback: data.feedback,
                     })}
                     onSuccess={() => {
                        setData('feedback', '');
                        setOpen(false);
                     }}
                     className="space-y-6 pt-4"
                  >
                     {({ errors, processing }) => (
                        <>
                           <div className="space-y-2">
                              <Label className="text-sm font-semibold">
                                 Status
                              </Label>
                              <Select required name="status">
                                 <SelectTrigger className="w-full border-input bg-background capitalize">
                                    <SelectValue placeholder="Select the approval status" />
                                 </SelectTrigger>
                                 <SelectContent>
                                    {statuses.map((status) => (
                                       <SelectItem
                                          key={status}
                                          value={status}
                                          className="cursor-pointer capitalize"
                                       >
                                          {status}
                                       </SelectItem>
                                    ))}
                                 </SelectContent>
                              </Select>
                              <InputError message={errors.status} />
                           </div>

                           <div className="space-y-2">
                              <Label className="text-sm font-semibold">
                                 Feedback (Optional)
                              </Label>
                              <Textarea
                                 value={data.feedback}
                                 onChange={(e) =>
                                    setData('feedback', e.target.value)
                                 }
                                 rows={4}
                              />
                              <InputError message={errors.feedback} />
                           </div>

                           <div className="flex justify-end gap-3 pt-2">
                              <Button
                                 type="button"
                                 variant="outline"
                                 onClick={() => setOpen(false)}
                                 disabled={processing}
                              >
                                 Cancel
                              </Button>
                              <LoadingButton
                                 loading={processing}
                                 className="px-6"
                              >
                                 Submit
                              </LoadingButton>
                           </div>
                        </>
                     )}
                  </Form>
               </DialogContent>
            </Dialog>
         ) : (
            /* Static Badge */
            <span
               className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize select-none',
                  statusConfig.bg,
               )}
            >
               <span className="relative flex h-2 w-2">
                  <span
                     className={cn(
                        'relative inline-flex h-2 w-2 rounded-full',
                        statusConfig.dot,
                     )}
                  ></span>
               </span>
               {product.status}
            </span>
         )}

         {/* Actions — Collaborative mode only. Administrative mode's own
             requirements dialog lives next to its dropdown above. */}
         {!isAdministrativeMode &&
            (approve_able ? (
               user.role === 'instructor' &&
               product.status !== 'approved' &&
               product.status !== 'pending' && (
                  <Form {...productRoutes.status.form(product.id)}>
                     {({ processing }) => (
                        <>
                           <input type="hidden" name="status" value="pending" />
                           <LoadingButton loading={processing}>
                              <Send className="mr-1.5 h-4 w-4" />
                              Submit for Approval
                           </LoadingButton>
                        </>
                     )}
                  </Form>
               )
            ) : (
               <ProductRequirementsDialog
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
               />
            ))}
      </div>
   );
};

export default ProductUpdateHeader;
