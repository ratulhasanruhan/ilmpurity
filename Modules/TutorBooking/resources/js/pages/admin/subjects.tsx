import Breadcrumbs from '@/components/breadcrumbs';
import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import DashboardLayout from '@/layouts/dashboard/layout';
import { destroy, store, update } from '@/routes/tutoring/admin/subjects';
import {
   destroy as destroyCategory,
   store as storeCategory,
   update as updateCategory,
} from '@/routes/tutoring/admin/subjects/categories';
import { router, useForm, usePage } from '@inertiajs/react';
import { Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import ConfirmButton from '../../components/confirm-button';

type Editing =
   | { kind: 'category'; category: AdminSubjectCategory | null }
   | { kind: 'subject'; categoryId: number; subject: AdminSubject | null }
   | null;

const EditDialog = ({
   editing,
   onClose,
}: {
   editing: Exclude<Editing, null>;
   onClose: () => void;
}) => {
   const current =
      editing.kind === 'category' ? editing.category : editing.subject;
   const form = useForm({
      name: current?.name ?? '',
      sort_order: current?.sort_order ?? 0,
      is_active: current?.is_active ?? true,
      category_id: editing.kind === 'subject' ? editing.categoryId : 0,
   });

   const submit = (event: FormEvent) => {
      event.preventDefault();

      const options = { preserveScroll: true, onSuccess: onClose };

      if (editing.kind === 'category') {
         if (editing.category) {
            form.put(updateCategory.url(editing.category.id), options);
         } else {
            form.post(storeCategory.url(), options);
         }
      } else if (editing.subject) {
         form.put(update.url(editing.subject.id), options);
      } else {
         form.post(store.url(), options);
      }
   };

   const noun = editing.kind === 'category' ? 'category' : 'subject';

   return (
      <Dialog open onOpenChange={(open) => !open && onClose()}>
         <DialogContent>
            <DialogHeader>
               <DialogTitle>
                  {current ? `Edit ${noun}` : `New ${noun}`}
               </DialogTitle>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-4">
               <div className="space-y-1.5">
                  <Label htmlFor="subject-name">Name</Label>
                  <Input
                     id="subject-name"
                     value={form.data.name}
                     onChange={(event) =>
                        form.setData('name', event.target.value)
                     }
                     autoFocus
                  />
                  <InputError message={form.errors.name} />
               </div>

               <div className="space-y-1.5">
                  <Label htmlFor="subject-order">Order</Label>
                  <Input
                     id="subject-order"
                     type="number"
                     min={0}
                     value={form.data.sort_order}
                     onChange={(event) =>
                        form.setData('sort_order', Number(event.target.value))
                     }
                  />
                  <InputError message={form.errors.sort_order} />
               </div>

               <label className="flex items-center gap-2 text-sm">
                  <Checkbox
                     checked={form.data.is_active}
                     onCheckedChange={(checked) =>
                        form.setData('is_active', checked === true)
                     }
                  />
                  Active (shown to students and tutors)
               </label>
               <InputError message={form.errors.category_id} />

               <LoadingButton
                  type="submit"
                  loading={form.processing}
                  disabled={form.processing}
               >
                  Save
               </LoadingButton>
            </form>
         </DialogContent>
      </Dialog>
   );
};

const Subjects = () => {
   const { categories } = usePage<AdminSubjectsPageProps>().props;
   const [editing, setEditing] = useState<Editing>(null);

   return (
      <>
         <Breadcrumbs
            title="Subjects"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Subjects' },
            ]}
            className="mb-4"
         />

         <div className="mb-4 flex justify-end">
            <Button
               type="button"
               onClick={() => setEditing({ kind: 'category', category: null })}
            >
               <Plus className="mr-1 h-4 w-4" />
               New category
            </Button>
         </div>

         {categories.length === 0 && (
            <Card className="p-10 text-center text-muted-foreground">
               No subjects yet. Create a category, then add subjects to it.
            </Card>
         )}

         <div className="space-y-6">
            {categories.map((category) => (
               <Card key={category.id}>
                  <CardHeader className="flex flex-row items-center justify-between gap-3">
                     <CardTitle className="flex items-center gap-2 text-base">
                        {category.name}
                        {!category.is_active && (
                           <Badge variant="outline">Hidden</Badge>
                        )}
                     </CardTitle>
                     <div className="flex gap-2">
                        <Button
                           type="button"
                           variant="outline"
                           size="sm"
                           onClick={() =>
                              setEditing({
                                 kind: 'subject',
                                 categoryId: category.id,
                                 subject: null,
                              })
                           }
                        >
                           <Plus className="mr-1 h-3.5 w-3.5" />
                           Subject
                        </Button>
                        <Button
                           type="button"
                           variant="ghost"
                           size="icon"
                           aria-label={`Edit ${category.name}`}
                           onClick={() =>
                              setEditing({ kind: 'category', category })
                           }
                        >
                           <Pencil className="h-4 w-4" />
                        </Button>
                        <ConfirmButton
                           label="Delete"
                           title={`Delete ${category.name}?`}
                           description="A category can only be deleted when it has no subjects."
                           confirmLabel="Delete category"
                           onConfirm={() =>
                              router.delete(destroyCategory.url(category.id), {
                                 preserveScroll: true,
                              })
                           }
                        />
                     </div>
                  </CardHeader>
                  <CardContent>
                     {category.subjects.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                           No subjects in this category yet.
                        </p>
                     ) : (
                        <ul className="divide-y">
                           {category.subjects.map((subject) => (
                              <li
                                 key={subject.id}
                                 className="flex items-center justify-between gap-3 py-2 text-sm"
                              >
                                 <span className="flex items-center gap-2">
                                    {subject.name}
                                    {!subject.is_active && (
                                       <Badge variant="outline">Hidden</Badge>
                                    )}
                                 </span>
                                 <span className="flex items-center gap-2">
                                    <span className="text-xs text-muted-foreground">
                                       {subject.tutors_count} tutor
                                       {subject.tutors_count === 1 ? '' : 's'}
                                    </span>
                                    <Button
                                       type="button"
                                       variant="ghost"
                                       size="icon"
                                       aria-label={`Edit ${subject.name}`}
                                       onClick={() =>
                                          setEditing({
                                             kind: 'subject',
                                             categoryId: category.id,
                                             subject,
                                          })
                                       }
                                    >
                                       <Pencil className="h-4 w-4" />
                                    </Button>
                                    <ConfirmButton
                                       label="Delete"
                                       title={`Delete ${subject.name}?`}
                                       description="A subject that tutors teach cannot be deleted. Hide it instead."
                                       confirmLabel="Delete subject"
                                       onConfirm={() =>
                                          router.delete(
                                             destroy.url(subject.id),
                                             { preserveScroll: true },
                                          )
                                       }
                                    />
                                 </span>
                              </li>
                           ))}
                        </ul>
                     )}
                  </CardContent>
               </Card>
            ))}
         </div>

         {editing && (
            <EditDialog
               key={JSON.stringify(editing)}
               editing={editing}
               onClose={() => setEditing(null)}
            />
         )}
      </>
   );
};

Subjects.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default Subjects;
