import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import mediaFolders from '@/routes/media-folders';
import type { MediaFolder } from './types';

interface Props {
   folder: MediaFolder;
   autoFocus?: boolean;
   onDone?: () => void;
}

export function InlineFolderName({ folder, autoFocus, onDone }: Props) {
   const [editing, setEditing] = useState(autoFocus ?? false);
   const [value, setValue] = useState(folder.name);
   const inputRef = useRef<HTMLInputElement>(null);

   useEffect(() => {
      if (editing) {
         setTimeout(() => {
            inputRef.current?.select();
         }, 0);
      }
   }, [editing]);

   const save = () => {
      const trimmed = value.trim();

      if (!trimmed || trimmed === folder.name) {
         setValue(folder.name);
         setEditing(false);
         onDone?.();

         return;
      }

      router.patch(
         mediaFolders.update.url(folder.id),
         { name: trimmed },
         {
            preserveScroll: true,
            onSuccess: () => {
               setEditing(false);
               onDone?.();
            },
            onError: () => {
               setValue(folder.name);
               setEditing(false);
               onDone?.();
            },
         },
      );
   };

   const handleKey = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
         save();
      }

      if (e.key === 'Escape') {
         setValue(folder.name);
         setEditing(false);
         onDone?.();
      }
   };

   if (editing) {
      return (
         <div
            className="flex min-w-0 flex-1 items-center gap-1"
            onClick={(e) => e.stopPropagation()}
         >
            <Input
               ref={inputRef}
               value={value}
               onChange={(e) => setValue(e.target.value)}
               onBlur={save}
               onKeyDown={handleKey}
               className="h-11 w-full text-sm"
               autoFocus
            />
         </div>
      );
   }

   return (
      <span
         className="max-w-32 truncate"
         onDoubleClick={() => setEditing(true)}
         title={folder.name}
      >
         {folder.name}
      </span>
   );
}
