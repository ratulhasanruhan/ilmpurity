import { Folder, Pencil } from 'lucide-react';
import { useState } from 'react';
import ActionsDropdown from '@/components/actions-dropdown';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import mediaFolders from '@/routes/media-folders';
import { InlineFolderName } from './inline-folder-name';
import type { MediaFolder } from './types';

interface Props {
   folder: MediaFolder;
   active: boolean;
   onClick: () => void;
}

export function MediaFolderItem({ folder, active, onClick }: Props) {
   const [renaming, setRenaming] = useState(false);

   return (
      <div
         className={cn(
            'group flex h-11 w-full items-center gap-1.5 rounded-md text-sm transition-colors',
            active
               ? 'bg-accent font-medium'
               : 'border border-border text-muted-foreground hover:bg-muted hover:text-foreground',
         )}
      >
         {renaming ? (
            <InlineFolderName
               folder={folder}
               autoFocus
               onDone={() => setRenaming(false)}
            />
         ) : (
            <button
               type="button"
               onClick={onClick}
               className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 py-1.5 pl-3 text-left"
            >
               <Folder className="h-4 w-4 shrink-0 text-muted-foreground" />
               <span className="flex-1 truncate">{folder.name}</span>
            </button>
         )}

         <span className="ml-auto shrink-0 text-xs text-muted-foreground">
            {folder.items_count}
         </span>

         {!renaming && (
            <ActionsDropdown
               align="end"
               side="bottom"
               buttonClass="h-5 w-5 ml-1 bg-transparent opacity-0 group-hover:opacity-100 p-0 shrink-0"
               routes={[
                  {
                     label: 'Delete',
                     method: 'delete',
                     route: mediaFolders.destroy.url(folder.id),
                     message:
                        'Delete this folder? Its items will become uncategorized, not deleted.',
                  },
               ]}
               component={
                  <Button
                     size="sm"
                     variant="ghost"
                     className="w-full justify-start has-[svg]:!px-2"
                     onClick={(e) => {
                        e.stopPropagation();
                        setRenaming(true);
                     }}
                  >
                     <Pencil size={15} />
                     Edit
                  </Button>
               }
            />
         )}
      </div>
   );
}
