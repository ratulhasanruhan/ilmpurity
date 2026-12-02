/**
 * Format an amount in the platform currency, e.g. "$25.00".
 */
export function formatMoney(amount: number, currency: string): string {
   try {
      return new Intl.NumberFormat(undefined, {
         style: 'currency',
         currency,
         minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      }).format(amount);
   } catch {
      return `${currency} ${amount}`;
   }
}

/**
 * The viewer's own IANA time zone, used to show slots in their local time.
 */
export function browserTimezone(): string {
   return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
}

export function formatTime(iso: string, timezone: string): string {
   return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: timezone,
   }).format(new Date(iso));
}

export function formatDay(date: string, timezone: string): string {
   // A noon anchor keeps the weekday stable across daylight-saving changes.
   return new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: timezone,
   }).format(new Date(`${date}T12:00:00`));
}

export function initials(name: string): string {
   return name
      .split(' ')
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();
}

export function formatDateTime(iso: string, timezone: string): string {
   return new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      timeZone: timezone,
   }).format(new Date(iso));
}

export function formatRange(
   start: string,
   end: string,
   timezone: string,
): string {
   return `${formatDateTime(start, timezone)} – ${formatTime(end, timezone)}`;
}

/**
 * Add-to-calendar links; the .ics download covers every other calendar app.
 */
export function calendarLinks(
   title: string,
   start: string,
   end: string,
   details: string,
): { google: string; outlook: string } {
   const compact = (iso: string) =>
      iso.replace(/[-:]/g, '').replace(/\.\d+/, '');
   const query = (params: Record<string, string>) =>
      new URLSearchParams(params).toString();

   return {
      google: `https://calendar.google.com/calendar/render?${query({
         action: 'TEMPLATE',
         text: title,
         dates: `${compact(start)}/${compact(end)}`,
         details,
      })}`,
      outlook: `https://outlook.live.com/calendar/0/deeplink/compose?${query({
         path: '/calendar/action/compose',
         rru: 'addevent',
         subject: title,
         startdt: start,
         enddt: end,
         body: details,
      })}`,
   };
}

/**
 * "1 review", "2 reviews".
 */
export function plural(count: number, one: string, many = `${one}s`): string {
   return `${count} ${count === 1 ? one : many}`;
}
