import Breadcrumbs from '@/components/breadcrumbs';
import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import { Button } from '@/components/ui/button';
import {
   Card,
   CardContent,
   CardDescription,
   CardHeader,
   CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import DashboardLayout from '@/layouts/dashboard/layout';
import { tick, update } from '@/routes/tutoring/admin/settings';
import { router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';

const MAX_REFUND_TIERS = 6;

const numberOrZero = (value: string): number => {
   const parsed = Number(value);

   return Number.isFinite(parsed) ? parsed : 0;
};

const Settings = () => {
   const { props } = usePage<TutoringSettingsPageProps>();
   const { settings, options, tick: tickStatus } = props;

   const form = useForm<TutoringSettings>({
      booking: settings.booking,
      tutors: settings.tutors,
      sessions: settings.sessions,
      recordings: settings.recordings,
      money: settings.money,
   });
   const { booking, money } = form.data;

   const setBooking = <K extends keyof TutoringBookingSettings>(
      key: K,
      value: TutoringBookingSettings[K],
   ) => form.setData('booking', { ...booking, [key]: value });

   const setMoney = <K extends keyof TutoringMoneySettings>(
      key: K,
      value: TutoringMoneySettings[K],
   ) => form.setData('money', { ...money, [key]: value });

   const toggleDuration = (minutes: number, checked: boolean) => {
      const durations = checked
         ? [...booking.durations, minutes].sort((a, b) => a - b)
         : booking.durations.filter((value) => value !== minutes);

      form.setData('booking', {
         ...booking,
         durations,
         default_duration: durations.includes(booking.default_duration)
            ? booking.default_duration
            : (durations[0] ?? booking.default_duration),
      });
   };

   const updateTier = (
      index: number,
      key: keyof TutoringRefundTier,
      value: number,
   ) =>
      setMoney(
         'refund_tiers',
         money.refund_tiers.map((tier, position) =>
            position === index ? { ...tier, [key]: value } : tier,
         ),
      );

   const submit = (event: FormEvent) => {
      event.preventDefault();
      form.put(update.url(), { preserveScroll: true });
   };

   const numberField = (
      id: string,
      label: string,
      value: number,
      onChange: (value: number) => void,
      error: string | undefined,
      hint?: string,
   ) => (
      <div className="space-y-1.5">
         <Label htmlFor={id}>{label}</Label>
         <Input
            id={id}
            type="number"
            min={0}
            value={value}
            onChange={(event) => onChange(numberOrZero(event.target.value))}
         />
         {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
         <InputError message={error} />
      </div>
   );

   return (
      <>
         <Breadcrumbs
            title="Tutoring settings"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Tutoring' },
               { title: 'Settings' },
            ]}
            className="mb-4"
         />

         <form onSubmit={submit} className="space-y-6">
            <Card className="py-6">
               <CardHeader>
                  <CardTitle className="text-base">Booking rules</CardTitle>
                  <CardDescription>
                     Session lengths, notice periods and how a booking is
                     confirmed.
                  </CardDescription>
               </CardHeader>
               <CardContent className="space-y-5">
                  <div className="space-y-2">
                     <Label>Allowed session lengths</Label>
                     <div className="flex flex-wrap gap-4">
                        {options.durations.map((minutes) => (
                           <label
                              key={minutes}
                              className="flex items-center gap-2 text-sm"
                           >
                              <Checkbox
                                 checked={booking.durations.includes(minutes)}
                                 onCheckedChange={(checked) =>
                                    toggleDuration(minutes, checked === true)
                                 }
                              />
                              {minutes} min
                           </label>
                        ))}
                     </div>
                     <InputError
                        message={
                           form.errors['booking.durations'] ??
                           form.errors['booking.durations.0']
                        }
                     />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                     <div className="space-y-1.5">
                        <Label>Default session length</Label>
                        <Select
                           value={String(booking.default_duration)}
                           onValueChange={(value) =>
                              setBooking('default_duration', Number(value))
                           }
                        >
                           <SelectTrigger>
                              <SelectValue />
                           </SelectTrigger>
                           <SelectContent>
                              {booking.durations.map((minutes) => (
                                 <SelectItem
                                    key={minutes}
                                    value={String(minutes)}
                                 >
                                    {minutes} min
                                 </SelectItem>
                              ))}
                           </SelectContent>
                        </Select>
                        <InputError
                           message={form.errors['booking.default_duration']}
                        />
                     </div>

                     <div className="space-y-1.5">
                        <Label>Booking confirmation</Label>
                        <Select
                           value={booking.approval_mode}
                           onValueChange={(value) =>
                              setBooking(
                                 'approval_mode',
                                 value as TutoringBookingSettings['approval_mode'],
                              )
                           }
                        >
                           <SelectTrigger>
                              <SelectValue />
                           </SelectTrigger>
                           <SelectContent>
                              {options.approvalModes.map((mode) => (
                                 <SelectItem key={mode} value={mode}>
                                    {mode === 'auto'
                                       ? 'Automatic: payment confirms the booking'
                                       : 'Manual: the tutor accepts each request'}
                                 </SelectItem>
                              ))}
                           </SelectContent>
                        </Select>
                        <InputError
                           message={form.errors['booking.approval_mode']}
                        />
                     </div>

                     {numberField(
                        'hold_minutes',
                        'Slot hold (minutes)',
                        booking.hold_minutes,
                        (value) => setBooking('hold_minutes', value),
                        form.errors['booking.hold_minutes'],
                        'How long an unpaid booking keeps its slot. Keep it long enough for card payments to finish.',
                     )}
                     {numberField(
                        'min_notice_minutes',
                        'Minimum notice (minutes)',
                        booking.min_notice_minutes,
                        (value) => setBooking('min_notice_minutes', value),
                        form.errors['booking.min_notice_minutes'],
                        'The soonest a student can book, counted from now.',
                     )}
                     {numberField(
                        'buffer_minutes',
                        'Buffer between sessions (minutes)',
                        booking.buffer_minutes,
                        (value) => setBooking('buffer_minutes', value),
                        form.errors['booking.buffer_minutes'],
                     )}
                     {numberField(
                        'early_join_minutes',
                        'Room opens before start (minutes)',
                        booking.early_join_minutes,
                        (value) => setBooking('early_join_minutes', value),
                        form.errors['booking.early_join_minutes'],
                     )}
                     {numberField(
                        'no_show_grace_minutes',
                        'No-show grace period (minutes)',
                        booking.no_show_grace_minutes,
                        (value) => setBooking('no_show_grace_minutes', value),
                        form.errors['booking.no_show_grace_minutes'],
                     )}
                     {numberField(
                        'max_advance_days',
                        'Book up to (days ahead)',
                        booking.max_advance_days,
                        (value) => setBooking('max_advance_days', value),
                        form.errors['booking.max_advance_days'],
                        'How far into the future students can reserve a session.',
                     )}
                     {numberField(
                        'request_response_hours',
                        'Tutor response time (hours)',
                        booking.request_response_hours,
                        (value) => setBooking('request_response_hours', value),
                        form.errors['booking.request_response_hours'],
                        'With manual confirmation, a request the tutor has not answered by then is declined and refunded.',
                     )}
                  </div>
               </CardContent>
            </Card>

            <Card className="py-6">
               <CardHeader>
                  <CardTitle className="text-base">Tutors</CardTitle>
                  <CardDescription>
                     Who can apply to teach on the platform.
                  </CardDescription>
               </CardHeader>
               <CardContent>
                  <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
                     <span className="space-y-0.5">
                        <span className="block text-sm font-medium">
                           Accept new tutor applications
                        </span>
                        <span className="block text-xs text-muted-foreground">
                           Turn off to pause sign-ups, for example while you
                           catch up on reviews.
                        </span>
                     </span>
                     <Switch
                        checked={form.data.tutors.applications_open}
                        onCheckedChange={(checked) =>
                           form.setData('tutors', {
                              applications_open: checked,
                           })
                        }
                     />
                  </label>
               </CardContent>
            </Card>

            <Card className="py-6">
               <CardHeader>
                  <CardTitle className="text-base">Money</CardTitle>
                  <CardDescription>
                     Escrow, commission and refunds for cancelled sessions.
                  </CardDescription>
               </CardHeader>
               <CardContent className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                     {numberField(
                        'escrow_buffer_days',
                        'Escrow after completion (days)',
                        money.escrow_buffer_days,
                        (value) => setMoney('escrow_buffer_days', value),
                        form.errors['money.escrow_buffer_days'],
                        'Earnings are held this long after a session ends. Use 0 to release immediately.',
                     )}

                     <div className="space-y-1.5">
                        <Label htmlFor="commission_percent">
                           Platform commission (%)
                        </Label>
                        <Input
                           id="commission_percent"
                           type="number"
                           min={0}
                           max={100}
                           step="0.01"
                           placeholder="Follow the site revenue share"
                           value={money.commission_percent ?? ''}
                           onChange={(event) =>
                              setMoney(
                                 'commission_percent',
                                 event.target.value === ''
                                    ? null
                                    : numberOrZero(event.target.value),
                              )
                           }
                        />
                        <p className="text-xs text-muted-foreground">
                           Leave empty to use 100% minus the instructor revenue
                           share set in System settings.
                        </p>
                        <InputError
                           message={form.errors['money.commission_percent']}
                        />
                     </div>
                  </div>

                  <div className="space-y-1.5">
                     <Label htmlFor="jitsi-domain">Session room server</Label>
                     <Input
                        id="jitsi-domain"
                        value={form.data.sessions.jitsi_domain}
                        onChange={(event) =>
                           form.setData('sessions', {
                              jitsi_domain: event.target.value,
                           })
                        }
                     />
                     <p className="text-xs text-muted-foreground">
                        The Jitsi Meet server for online sessions. The public
                        meet.jit.si works without an account; use your own
                        domain for branding and control.
                     </p>
                     <InputError
                        message={form.errors['sessions.jitsi_domain']}
                     />
                  </div>

                  <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
                     <span className="space-y-0.5">
                        <span className="block text-sm font-medium">
                           Session recordings
                        </span>
                        <span className="block text-xs text-muted-foreground">
                           Tutors can attach a recording link to a completed
                           session, only when the student agreed beforehand.
                        </span>
                     </span>
                     <Switch
                        checked={form.data.recordings.enabled}
                        onCheckedChange={(checked) =>
                           form.setData('recordings', { enabled: checked })
                        }
                     />
                  </label>

                  <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
                     <span className="space-y-0.5">
                        <span className="block text-sm font-medium">
                           First session free
                        </span>
                        <span className="block text-xs text-muted-foreground">
                           A new student's first session costs nothing. The
                           tutor is still paid.
                        </span>
                     </span>
                     <Switch
                        checked={money.free_first_session}
                        onCheckedChange={(checked) =>
                           setMoney('free_first_session', checked)
                        }
                     />
                  </label>

                  <div className="space-y-3">
                     <div>
                        <Label>Refund when a student cancels</Label>
                        <p className="text-xs text-muted-foreground">
                           The first row that matches how far ahead the student
                           cancels applies. Rows are checked from the longest
                           lead time down.
                        </p>
                     </div>

                     {money.refund_tiers.map((tier, index) => (
                        <div
                           key={index}
                           className="flex flex-wrap items-end gap-3"
                        >
                           <div className="space-y-1.5">
                              <Label htmlFor={`tier-hours-${index}`}>
                                 At least (hours before start)
                              </Label>
                              <Input
                                 id={`tier-hours-${index}`}
                                 type="number"
                                 min={0}
                                 className="w-40"
                                 value={tier.hours_before}
                                 onChange={(event) =>
                                    updateTier(
                                       index,
                                       'hours_before',
                                       numberOrZero(event.target.value),
                                    )
                                 }
                              />
                           </div>
                           <div className="space-y-1.5">
                              <Label htmlFor={`tier-percent-${index}`}>
                                 Refund (%)
                              </Label>
                              <Input
                                 id={`tier-percent-${index}`}
                                 type="number"
                                 min={0}
                                 max={100}
                                 className="w-32"
                                 value={tier.refund_percent}
                                 onChange={(event) =>
                                    updateTier(
                                       index,
                                       'refund_percent',
                                       numberOrZero(event.target.value),
                                    )
                                 }
                              />
                           </div>
                           <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label="Remove tier"
                              disabled={money.refund_tiers.length <= 1}
                              onClick={() =>
                                 setMoney(
                                    'refund_tiers',
                                    money.refund_tiers.filter(
                                       (_, position) => position !== index,
                                    ),
                                 )
                              }
                           >
                              <Trash2 className="h-4 w-4" />
                           </Button>
                           <InputError
                              message={
                                 form.errors[
                                    `money.refund_tiers.${index}.hours_before`
                                 ] ??
                                 form.errors[
                                    `money.refund_tiers.${index}.refund_percent`
                                 ]
                              }
                           />
                        </div>
                     ))}

                     <InputError message={form.errors['money.refund_tiers']} />

                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={money.refund_tiers.length >= MAX_REFUND_TIERS}
                        onClick={() =>
                           setMoney('refund_tiers', [
                              ...money.refund_tiers,
                              { hours_before: 0, refund_percent: 0 },
                           ])
                        }
                     >
                        <Plus className="mr-1 h-4 w-4" />
                        Add tier
                     </Button>
                  </div>
               </CardContent>
            </Card>

            <div className="flex justify-end">
               <LoadingButton
                  type="submit"
                  loading={form.processing}
                  disabled={form.processing}
               >
                  Save settings
               </LoadingButton>
            </div>
         </form>

         <Card className="mt-6 py-6">
            <CardHeader>
               <CardTitle className="text-base">Background tasks</CardTitle>
               <CardDescription>
                  Releasing expired holds, completing sessions, releasing
                  earnings and sending reminders run automatically while people
                  use the site, at most once a minute.
               </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="text-muted-foreground">
                     {tickStatus.lastRun
                        ? `Last run ${new Date(tickStatus.lastRun.ran_at).toLocaleString()} (${tickStatus.lastRun.source})`
                        : 'No run recorded yet'}
                  </span>
               </div>

               {tickStatus.lastRun &&
                  Object.keys(tickStatus.lastRun.errors).length > 0 && (
                     <p className="text-sm text-destructive">
                        Failed:{' '}
                        {Object.keys(tickStatus.lastRun.errors).join(', ')}
                     </p>
                  )}

               <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                     router.post(tick.url(), {}, { preserveScroll: true })
                  }
               >
                  Run tasks now
               </Button>
            </CardContent>
         </Card>
      </>
   );
};

Settings.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default Settings;
