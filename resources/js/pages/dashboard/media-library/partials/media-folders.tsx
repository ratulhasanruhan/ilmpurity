import { router } from '@inertiajs/react';
import { FolderPlus, LayoutGrid } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import mediaFolders from '@/routes/media-folders';
import { MediaFolderItem } from './media-folder-item';
import type { MediaFolder } from './types';

interface Props {
   folders: MediaFolder[];
   folderId: number | string | null;
   onNavigate: (folderId: number | null) => void;
}

const MediaFolders = ({ folders, folderId, onNavigate }: Props) => {
   const [creating, setCreating] = useState(false);
   const [newName, setNewName] = useState('');

   const activeFolderId = folderId ? Number(folderId) : null;

   const submitCreate = () => {
      if (!newName.trim()) {
         setCreating(false);

         return;
      }

      router.post(
         mediaFolders.store.url(),
         { name: newName.trim() },
         {
            preserveScroll: true,
            onSuccess: () => {
               setNewName('');
               setCreating(false);
            },
         },
      );
   };

   return (
      <div className="space-y-3">
         <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
               Folders
            </span>
            <Button
               size="icon"
               variant="outline"
               className="h-8 w-8"
               onClick={() => setCreating(true)}
            >
               <FolderPlus className="h-4 w-4" />
            </Button>
         </div>

         <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-6">
            <Button
               type="button"
               variant={folderId == null ? 'outline' : 'ghost'}
               onClick={() => {
                  onNavigate(null);
               }}
               className={cn(
                  'min-h-11 justify-start',
                  folderId !== null && 'border border-border',
               )}
            >
               <LayoutGrid className="h-4 w-4 shrink-0 text-muted-foreground" />
               <span className="truncate">All items</span>
            </Button>

            {folders.map((folder) => (
               <MediaFolderItem
                  key={folder.id}
                  folder={folder}
                  active={activeFolderId === folder.id}
                  onClick={() => onNavigate(folder.id)}
               />
            ))}

            {creating && (
               <Input
                  autoFocus
                  placeholder="Folder name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onBlur={submitCreate}
                  onKeyDown={(e) => {
                     if (e.key === 'Enter') {
                        submitCreate();
                     }

                     if (e.key === 'Escape') {
                        setCreating(false);
                        setNewName('');
                     }
                  }}
                  className="h-9 w-40 text-sm"
               />
            )}
         </div>
      </div>
   );
};

export default MediaFolders;
