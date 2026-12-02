import { router } from '@inertiajs/react';
import { Archive, ArchiveRestore, Trash2, X } from 'lucide-react';
import {
   AlertDialog,
   AlertDialogAction,
   AlertDialogCancel,
   AlertDialogContent,
   AlertDialogDescription,
   AlertDialogFooter,
   AlertDialogHeader,
   AlertDialogTitle,
   AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import mediaLibrary from '@/routes/media-library';
import type { MediaFolder } from './types';

interface Props {
   activeTab: string;
   selected: Set<number>;
   folders: MediaFolder[];
   allSelected: boolean;
   onToggleSelectAll: () => void;
   onCancel: () => void;
}

const BulkActionBar = ({
   activeTab,
   selected,
   folders,
   allSelected,
   onToggleSelectAll,
   onCancel,
}: Props) => {
   if (selected.size === 0) {
      return null;
   }

   const ids = Array.from(selected);

   const archive = () => {
      router.patch(
         mediaLibrary.bulkArchive.url(),
         { ids },
         { preserveState: true, preserveScroll: true, onSuccess: onCancel },
      );
   };

   const restore = () => {
      router.patch(
         mediaLibrary.bulkRestore.url(),
         { ids },
         { preserveState: true, preserveScroll: true, onSuccess: onCancel },
      );
   };

   const move = (folderId: string) => {
      router.patch(
         mediaLibrary.bulkMove.url(),
         { ids, media_folder_id: folderId === 'none' ? null : folderId },
         { preserveState: true, preserveScroll: true, onSuccess: onCancel },
      );
   };

   const destroy = () => {
      router.delete(mediaLibrary.bulkDestroy.url(), {
         data: { ids },
         preserveState: true,
         preserveScroll: true,
         onSuccess: onCancel,
      });
   };

   return (
      <div className="flex flex-wrap items-center gap-3 rounded-md border bg-muted/50 px-3 py-2">
         <div className="flex items-center gap-2">
            <Checkbox
               checked={allSelected}
               onCheckedChange={onToggleSelectAll}
            />
            <span className="text-sm text-muted-foreground">
               {selected.size} selected
            </span>
         </div>

         <div className="ml-auto flex flex-wrap items-center gap-2">
            <Select onValueChange={move}>
               <SelectTrigger size="sm" className="h-8 w-36">
                  <SelectValue placeholder="Move to..." />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="none">Uncategorized</SelectItem>
                  {folders.map((folder) => (
                     <SelectItem key={folder.id} value={String(folder.id)}>
                        {folder.name}
                     </SelectItem>
                  ))}
               </SelectContent>
            </Select>

            {activeTab === 'archived' ? (
               <Button size="sm" variant="outline" onClick={restore}>
                  <ArchiveRestore className="h-4 w-4" />
                  Restore
               </Button>
            ) : (
               <Button size="sm" variant="outline" onClick={archive}>
                  <Archive className="h-4 w-4" />
                  Archive
               </Button>
            )}

            <AlertDialog>
               <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                     <Trash2 className="h-4 w-4" />
                     Delete
                  </Button>
               </AlertDialogTrigger>
               <AlertDialogContent>
                  <AlertDialogHeader>
                     <AlertDialogTitle>Delete selected media?</AlertDialogTitle>
                     <AlertDialogDescription>
                        This will permanently delete {selected.size} file
                        {selected.size !== 1 ? 's' : ''}. This action cannot be
                        undone.
                     </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                     <AlertDialogCancel>Cancel</AlertDialogCancel>
                     <AlertDialogAction onClick={destroy}>
                        Delete
                     </AlertDialogAction>
                  </AlertDialogFooter>
               </AlertDialogContent>
            </AlertDialog>

            <Button size="sm" variant="ghost" onClick={onCancel}>
               <X className="h-4 w-4" />
               Cancel
            </Button>
         </div>
      </div>
   );
};

export default BulkActionBar;
