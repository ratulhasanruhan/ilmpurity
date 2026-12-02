import { router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import TableFilter from '@/components/table/table-filter';
import TableFooter from '@/components/table/table-footer';
import { Card } from '@/components/ui/card';
import DashboardLayout from '@/layouts/dashboard/layout';
import mediaLibrary from '@/routes/media-library';
import BulkActionBar from './partials/bulk-action-bar';
import { LibraryHeader } from './partials/library-header';
import MediaFolders from './partials/media-folders';
import MediaGrid from './partials/media-grid';
import MediaTabs from './partials/media-tabs';
import type { MediaLibraryPageProps } from './partials/types';
import UploadDialog from './partials/upload-dialog';

const MediaLibraryIndex = () => {
   const { props } = usePage<MediaLibraryPageProps>();
   const { items, folders, stats, tab, folderId, search, groups } = props;

   const [selected, setSelected] = useState<Set<number>>(new Set());
   const [uploadOpen, setUploadOpen] = useState(false);

   const pageIds = items.data.map((item) => item.id);
   const allSelected =
      pageIds.length > 0 && pageIds.every((id) => selected.has(id));

   const navigate = (
      params: Record<string, string | number | null | undefined>,
   ) => {
      router.get(
         mediaLibrary.index.url(),
         { tab, media_folder_id: folderId, search, ...params },
         { preserveState: true, preserveScroll: true, replace: true },
      );
   };

   const toggleSelect = (id: number) => {
      setSelected((prev) => {
         const next = new Set(prev);

         if (next.has(id)) {
            next.delete(id);
         } else {
            next.add(id);
         }

         return next;
      });
   };

   const toggleSelectAll = () => {
      setSelected(allSelected ? new Set() : new Set(pageIds));
   };

   const clearSelection = () => setSelected(new Set());

   return (
      <>
         <LibraryHeader onUploadOpen={() => setUploadOpen(true)} />

         <Card>
            <TableFilter
               data={items}
               title="Media Library"
               globalSearch
               tablePageSizes={[12, 24, 48]}
               routeName="media-library.index"
            />

            <div className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
               <MediaFolders
                  folders={folders}
                  folderId={folderId}
                  onNavigate={(id) => {
                     clearSelection();
                     navigate({ media_folder_id: id, page: null });
                  }}
               />

               <MediaTabs
                  groups={groups}
                  stats={stats}
                  activeTab={tab}
                  onTabChange={(key) => {
                     clearSelection();
                     navigate({ tab: key, page: null });
                  }}
               />

               <BulkActionBar
                  activeTab={tab}
                  selected={selected}
                  folders={folders}
                  allSelected={allSelected}
                  onToggleSelectAll={toggleSelectAll}
                  onCancel={clearSelection}
               />

               <MediaGrid
                  items={items.data}
                  selected={selected}
                  onSelect={toggleSelect}
               />
            </div>

            <TableFooter
               className="border-none p-5 pt-0 sm:p-6 md:pt-0"
               routeName="media-library.index"
               paginationInfo={items}
            />
         </Card>

         <UploadDialog
            open={uploadOpen}
            onOpenChange={setUploadOpen}
            groups={groups}
            folders={folders}
            defaultFolderId={folderId}
         />
      </>
   );
};

MediaLibraryIndex.layout = (page: ReactNode) => (
   <DashboardLayout children={page} />
);

export default MediaLibraryIndex;
