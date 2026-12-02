import { FileArchive } from 'lucide-react';

export function EmptyState() {
   return (
      <div className="py-16 text-center">
         <FileArchive className="mx-auto h-10 w-10 text-muted-foreground" />
         <h3 className="mt-4 text-lg font-semibold">No media found</h3>
         <p className="mt-2 text-sm text-muted-foreground">
            Upload a file to get started.
         </p>
      </div>
   );
}
