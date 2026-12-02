import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { consent, destroy, store } from '@/routes/tutoring/recordings';
import { router, useForm } from '@inertiajs/react';

/**
 * Recording of a session: the student agrees beforehand, the tutor adds a
 * link afterwards, and both can open it.
 */
const RecordingPanel = ({
   bookingUuid,
   recording,
}: {
   bookingUuid: string;
   recording: TutoringBookingShowProps['recording'];
}) => {
   const form = useForm({ url: '' });

   const visible =
      recording.enabled &&
      (recording.canConsent || recording.canAdd || recording.items.length > 0);

   if (!visible) {
      return null;
   }

   return (
      <Card>
         <CardHeader>
            <CardTitle className="text-base">Recording</CardTitle>
         </CardHeader>
         <CardContent className="space-y-4 text-sm">
            {recording.canConsent && (
               <label className="flex items-center justify-between gap-4">
                  <span>
                     Allow the tutor to record this session and share the
                     recording with me.
                  </span>
                  <Switch
                     checked={recording.consent}
                     onCheckedChange={(allowed) =>
                        router.post(
                           consent.url(bookingUuid),
                           { allowed },
                           { preserveScroll: true },
                        )
                     }
                  />
               </label>
            )}

            {recording.items.length > 0 && (
               <ul className="space-y-2">
                  {recording.items.map((item) => (
                     <li
                        key={item.id}
                        className="flex items-center justify-between gap-3"
                     >
                        <a
                           href={item.url}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="truncate text-primary underline"
                        >
                           {item.source === 'youtube'
                              ? 'Watch on YouTube'
                              : 'Open recording'}
                        </a>
                        {item.can_remove && (
                           <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                 router.delete(destroy.url(item.id), {
                                    preserveScroll: true,
                                 })
                              }
                           >
                              Remove
                           </Button>
                        )}
                     </li>
                  ))}
               </ul>
            )}

            {recording.canAdd && (
               <form
                  className="space-y-2"
                  onSubmit={(event) => {
                     event.preventDefault();
                     form.post(store.url(bookingUuid), {
                        preserveScroll: true,
                        onSuccess: () => form.reset(),
                     });
                  }}
               >
                  <Label htmlFor="recording-url">Recording link</Label>
                  <Input
                     id="recording-url"
                     type="url"
                     placeholder="https://"
                     value={form.data.url}
                     onChange={(event) =>
                        form.setData('url', event.target.value)
                     }
                  />
                  <InputError message={form.errors.url} />
                  <Button
                     type="submit"
                     size="sm"
                     disabled={form.processing || form.data.url === ''}
                  >
                     Add recording
                  </Button>
               </form>
            )}
         </CardContent>
      </Card>
   );
};

export default RecordingPanel;
