import { Plus } from 'lucide-react';
import Breadcrumbs from '@/components/breadcrumbs';
import { Button } from '@/components/ui/button';

interface Props {
   onUploadOpen: () => void;
}

export function LibraryHeader({ onUploadOpen }: Props) {
   return (
      <Breadcrumbs
         title="Media Library"
         breadcrumbs={[
            { title: 'Dashboard', href: '/dashboard' },
            { title: 'Media Library' },
         ]}
         action={
            <Button className="h-9 px-4" onClick={onUploadOpen}>
               <Plus />
               Upload
            </Button>
         }
         className="mb-4"
      />
   );
}
