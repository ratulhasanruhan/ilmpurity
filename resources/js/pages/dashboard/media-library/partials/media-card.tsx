import { router } from '@inertiajs/react';
import {
   Archive,
   ArchiveRestore,
   Copy,
   FileArchive,
   FileText,
   Film,
   Image as ImageIcon,
   Eye,
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import ActionsDropdown from '@/components/actions-dropdown';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useClipboard } from '@/hooks/use-clipboard';
import { cn } from '@/lib/utils';
import mediaLibrary from '@/routes/media-library';
import type { MediaItem } from './types';
import { VideoThumbnail } from './video-thumbnail';

interface Props {
   item: MediaItem;
   isSelected: boolean;
   onSelect: (id: number) => void;
}

const groupIcons: Record<MediaItem['group'], typeof Film> = {
   videos: Film,
   images: ImageIcon,
   documents: FileText,
   compressed: FileArchive,
};

export function MediaCard({ item, isSelected, onSelect }: Props) {
   const [previewOpen, setPreviewOpen] = useState(false);
   const [, copy] = useClipboard();

   const handleCopy = async () => {
      const copied = await copy(item.url);

      if (copied) {
         toast.success('Link copied to clipboard.');
      } else {
         toast.error('Could not copy the link.');
      }
   };

   const toggleArchive = () => {
      router.patch(
         item.archived_at
            ? mediaLibrary.bulkRestore.url()
            : mediaLibrary.bulkArchive.url(),
         { ids: [item.id] },
         { preserveState: true, preserveScroll: true },
      );
   };

   const Icon = groupIcons[item.group];

   return (
      <div
         className={cn(
            'group relative overflow-hidden rounded-lg border transition-colors',
            isSelected && 'ring-2 ring-primary',
         )}
      >
         <div className="absolute top-2 left-2 z-30">
            <Checkbox
               checked={isSelected}
               onCheckedChange={() => onSelect(item.id)}
               className="cursor-pointer bg-background"
            />
         </div>

         <div className="absolute top-2 right-2 z-30">
            <ActionsDropdown
               align="end"
               side="bottom"
               buttonClass="h-7 w-7 bg-background/90 shadow-sm opacity-0 group-hover:opacity-100"
               routes={[
                  {
                     label: 'Delete',
                     method: 'delete',
                     route: mediaLibrary.destroy.url(item.id),
                     message: 'Are you sure you want to delete this file?',
                  },
               ]}
               component={
                  <>
                     {item.archived_at ? (
                        <Button
                           size="sm"
                           variant="ghost"
                           className="w-full justify-start has-[svg]:!px-2"
                           onClick={toggleArchive}
                        >
                           <ArchiveRestore size={15} />
                           Restore
                        </Button>
                     ) : (
                        <Button
                           size="sm"
                           variant="ghost"
                           className="w-full justify-start has-[svg]:!px-2"
                           onClick={toggleArchive}
                        >
                           <Archive size={15} />
                           Archive
                        </Button>
                     )}
                  </>
               }
            />
         </div>

         <div className="relative flex h-[200px] items-center justify-center overflow-hidden bg-muted">
            {item.group === 'images' ? (
               <img
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-cover"
               />
            ) : item.group === 'videos' ? (
               <VideoThumbnail src={item.url} name={item.name} />
            ) : (
               <Icon className="size-20 text-muted-foreground" />
            )}

            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
               {item.group === 'documents' || item.group === 'compressed' ? (
                  <a
                     href={item.url}
                     target="_blank"
                     rel="noreferrer"
                     className="cursor-pointer rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                  >
                     <Eye className="size-6" />
                  </a>
               ) : (
                  <button
                     type="button"
                     onClick={() => setPreviewOpen(true)}
                     className="cursor-pointer rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                  >
                     <Eye className="size-6" />
                  </button>
               )}
            </div>
         </div>

         <div className="space-y-1 p-2">
            <p className="truncate text-sm font-medium" title={item.name}>
               {item.name}
            </p>
            <div className="flex items-center justify-between">
               <span className="text-xs text-muted-foreground">
                  {item.formatted_size}
               </span>
               <button
                  type="button"
                  onClick={handleCopy}
                  className="flex cursor-pointer items-center gap-1 text-[13px] font-medium text-primary"
               >
                  <Copy className="size-3.5" />
                  Copy Link
               </button>
            </div>
         </div>

         <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
            <DialogContent className="max-h-[90vh] w-full max-w-4xl min-w-full overflow-y-auto border-none p-3 shadow-none">
               {item.group === 'images' && (
                  <img
                     src={item.url}
                     alt={item.name}
                     className="h-full w-full rounded-lg object-contain"
                  />
               )}
               {item.group === 'videos' && (
                  <video
                     src={item.url}
                     controls
                     className="h-full w-full rounded-lg object-contain"
                  />
               )}
            </DialogContent>
         </Dialog>
      </div>
   );
}
