import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { update } from '@/routes/tutoring/profile';
import { useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import Section from './section';

const MAX = 15;

const blank = (): TutorEditableCredential => ({
   type: 'education',
   title: '',
   institution: '',
   year_from: null,
   year_to: null,
   description: '',
});

const ExperienceSection = ({
   profile,
   types,
   onSaved,
}: {
   profile: TutorEditableProfile;
   types: string[];
   onSaved: () => void;
}) => {
   const form = useForm({ credentials: profile.credentials });

   const change = <K extends keyof TutorEditableCredential>(
      index: number,
      key: K,
      value: TutorEditableCredential[K],
   ) =>
      form.setData(
         'credentials',
         form.data.credentials.map((credential, position) =>
            position === index ? { ...credential, [key]: value } : credential,
         ),
      );

   const year = (value: string) => (value === '' ? null : Number(value));

   return (
      <Section
         title="Experience and education"
         description="Optional, but profiles with credentials get more bookings."
         processing={form.processing}
         onSubmit={() =>
            form.put(update.url('experience'), {
               preserveScroll: true,
               onSuccess: onSaved,
            })
         }
      >
         {form.data.credentials.map((credential, index) => (
            <div key={index} className="space-y-3 rounded-md border p-4">
               <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                     <Label>Type</Label>
                     <Select
                        value={credential.type}
                        onValueChange={(value) =>
                           change(
                              index,
                              'type',
                              value as TutorEditableCredential['type'],
                           )
                        }
                     >
                        <SelectTrigger className="capitalize">
                           <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                           {types.map((type) => (
                              <SelectItem
                                 key={type}
                                 value={type}
                                 className="capitalize"
                              >
                                 {type}
                              </SelectItem>
                           ))}
                        </SelectContent>
                     </Select>
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor={`cred-title-${index}`}>Title</Label>
                     <Input
                        id={`cred-title-${index}`}
                        value={credential.title}
                        onChange={(event) =>
                           change(index, 'title', event.target.value)
                        }
                     />
                     <InputError
                        message={form.errors[`credentials.${index}.title`]}
                     />
                  </div>
               </div>

               <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-1.5">
                     <Label htmlFor={`cred-inst-${index}`}>Institution</Label>
                     <Input
                        id={`cred-inst-${index}`}
                        value={credential.institution}
                        onChange={(event) =>
                           change(index, 'institution', event.target.value)
                        }
                     />
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor={`cred-from-${index}`}>From (year)</Label>
                     <Input
                        id={`cred-from-${index}`}
                        type="number"
                        value={credential.year_from ?? ''}
                        onChange={(event) =>
                           change(index, 'year_from', year(event.target.value))
                        }
                     />
                     <InputError
                        message={form.errors[`credentials.${index}.year_from`]}
                     />
                  </div>
                  <div className="space-y-1.5">
                     <Label htmlFor={`cred-to-${index}`}>To (year)</Label>
                     <Input
                        id={`cred-to-${index}`}
                        type="number"
                        value={credential.year_to ?? ''}
                        onChange={(event) =>
                           change(index, 'year_to', year(event.target.value))
                        }
                     />
                     <InputError
                        message={form.errors[`credentials.${index}.year_to`]}
                     />
                  </div>
               </div>

               <div className="space-y-1.5">
                  <Label htmlFor={`cred-desc-${index}`}>
                     Details (optional)
                  </Label>
                  <Textarea
                     id={`cred-desc-${index}`}
                     rows={2}
                     value={credential.description}
                     onChange={(event) =>
                        change(index, 'description', event.target.value)
                     }
                  />
               </div>

               <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                     form.setData(
                        'credentials',
                        form.data.credentials.filter(
                           (_, position) => position !== index,
                        ),
                     )
                  }
               >
                  <Trash2 className="mr-1 h-4 w-4" />
                  Remove
               </Button>
            </div>
         ))}

         <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={form.data.credentials.length >= MAX}
            onClick={() =>
               form.setData('credentials', [...form.data.credentials, blank()])
            }
         >
            <Plus className="mr-1 h-4 w-4" />
            Add experience or education
         </Button>
      </Section>
   );
};

export default ExperienceSection;
