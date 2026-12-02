import { Clock, Film } from 'lucide-react';
import { useState } from 'react';

interface Props {
   src: string;
   name: string;
}

function formatDuration(totalSeconds: number): string {
   if (!Number.isFinite(totalSeconds)) {
      return '';
   }

   const hours = Math.floor(totalSeconds / 3600);
   const minutes = Math.floor((totalSeconds % 3600) / 60);
   const seconds = Math.floor(totalSeconds % 60);
   const pad = (value: number) => String(value).padStart(2, '0');

   return hours > 0
      ? `${hours}:${pad(minutes)}:${pad(seconds)}`
      : `${minutes}:${pad(seconds)}`;
}

/**
 * Shows the video's own first frame as its thumbnail — browsers paint it
 * automatically once metadata loads, so this needs no server-side thumbnail
 * generation — plus a duration badge read off the same <video> element.
 */
export function VideoThumbnail({ src, name }: Props) {
   const [duration, setDuration] = useState<number | null>(null);
   const [errored, setErrored] = useState(false);

   if (errored) {
      return <Film className="h-10 w-10 text-muted-foreground" />;
   }

   return (
      <div className="relative h-full w-full">
         <video
            src={src}
            muted
            playsInline
            preload="metadata"
            aria-label={name}
            className="h-full w-full object-cover"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onError={() => setErrored(true)}
         />

         {duration !== null && (
            <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-xs font-medium text-white">
               <Clock className="h-3 w-3" />
               {formatDuration(duration)}
            </span>
         )}
      </div>
   );
}
