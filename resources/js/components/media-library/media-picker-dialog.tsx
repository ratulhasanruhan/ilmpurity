import {
   ChevronLeft,
   ChevronRight,
   FileArchive,
   FileText,
   Film,
   Image as ImageIcon,
   Search,
   Check,
   Copy,
   Loader2,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export type MediaGroupValue = 'videos' | 'images' | 'documents' | 'compressed';

interface MediaItemData {
   id: number;
   name: string;
   group: MediaGroupValue;
   mime_type: string | null;
   size: number;
   formatted_size: string;
   url: string;
   archived_at: string | null;
}

interface PaginationData {
   data: MediaItemData[];
   current_page: number;
   last_page: number;
   from: number;
   to: number;
   total: number;
   next_page_url: string | null;
   prev_page_url: string | null;
}

export interface MediaPickerDialogProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   onSelect?: (item: {
      id: number;
      url: string;
      name: string;
      group: MediaGroupValue;
   }) => void;
   onSelectMultiple?: (
      items: {
         id: number;
         url: string;
         name: string;
         group: MediaGroupValue;
      }[],
   ) => void;
   multiple?: boolean;
   /** If true, changes the Select button to Copy URL and copies to clipboard on click */
   copyMode?: boolean;
   /** Restrict visible group tabs, e.g. ['images']. Omit for all groups. */
   accept?: MediaGroupValue[];
}

const ALL_GROUPS: { value: MediaGroupValue; label: string }[] = [
   { value: 'images', label: 'Images' },
   { value: 'videos', label: 'Videos' },
   { value: 'documents', label: 'Documents' },
   { value: 'compressed', label: 'Compressed' },
];

const groupIcons: Record<MediaGroupValue, typeof Film> = {
   videos: Film,
   images: ImageIcon,
   documents: FileText,
   compressed: FileArchive,
};

/** Debounce — returns a stable function that fires `fn` only after `delay` ms of silence. */
function useDebouncedCallback<T extends (...args: any[]) => void>(
   fn: T,
   delay: number,
): T {
   const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

   return useCallback(
      ((...args) => {
         if (timer.current) {
            clearTimeout(timer.current);
         }
         timer.current = setTimeout(() => fn(...args), delay);
      }) as T,
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [fn, delay],
   );
}

export function MediaPickerDialog({
   open,
   onOpenChange,
   onSelect,
   onSelectMultiple,
   multiple,
   copyMode,
   accept,
}: MediaPickerDialogProps) {
   const visibleGroups = accept
      ? ALL_GROUPS.filter((g) => accept.includes(g.value))
      : ALL_GROUPS;

   const [activeTab, setActiveTab] = useState<string>('all');
   const [search, setSearch] = useState('');
   const [page, setPage] = useState(1);
   const [items, setItems] = useState<PaginationData | null>(null);
   const [selectedItems, setSelectedItems] = useState<MediaItemData[]>([]);
   const [loading, setLoading] = useState(false);
   const searchRef = useRef<HTMLInputElement>(null);

   const fetchItems = useCallback(
      async (opts: { tab: string; search: string; page: number }) => {
         setLoading(true);
         try {
            const params = new URLSearchParams();
            if (opts.tab !== 'all') {
               params.set('tab', opts.tab);
            }
            if (opts.search) {
               params.set('search', opts.search);
            }
            params.set('page', String(opts.page));
            params.set('per_page', '12');

            const res = await fetch(
               `/dashboard/media-library/picker?${params.toString()}`,
               {
                  headers: {
                     Accept: 'application/json',
                     'X-Requested-With': 'XMLHttpRequest',
                  },
               },
            );

            if (!res.ok) {
               throw new Error('Failed to fetch media items');
            }

            const json = (await res.json()) as { items: PaginationData };
            setItems(json.items);
         } catch {
            // fail silently — grid will stay empty
         } finally {
            setLoading(false);
         }
      },
      [],
   );

   // Re-fetch whenever filters change
   useEffect(() => {
      if (!open) {
         return;
      }
      fetchItems({ tab: activeTab, search, page });
   }, [open, activeTab, search, page, fetchItems]);

   // Reset state when dialog opens
   useEffect(() => {
      if (open) {
         setActiveTab(accept && accept.length === 1 ? accept[0] : 'all');
         setSearch('');
         setPage(1);
         setItems(null);
         setSelectedItems([]);
         if (searchRef.current) {
            searchRef.current.value = '';
         }
      }
   }, [open, accept]);

   const debouncedSearch = useDebouncedCallback((value: string) => {
      setSearch(value);
      setPage(1);
   }, 350);

   const handleTabChange = (tab: string) => {
      setActiveTab(tab);
      setPage(1);
   };

   const handleSelect = (item: MediaItemData) => {
      if (copyMode) {
         navigator.clipboard.writeText(item.url);
         // You could add a toast notification here if desired
         onOpenChange(false);
         return;
      }

      if (multiple) {
         setSelectedItems((prev) => {
            const exists = prev.some((i) => i.id === item.id);
            if (exists) {
               return prev.filter((i) => i.id !== item.id);
            }
            return [...prev, item];
         });
      } else {
         if (onSelect) {
            onSelect({
               id: item.id,
               url: item.url,
               name: item.name,
               group: item.group,
            });
         }
         onOpenChange(false);
      }
   };

   const tabs = [
      { key: 'all', label: 'All' },
      ...visibleGroups.map((g) => ({ key: g.value, label: g.label })),
   ];

   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="flex max-h-[90vh] w-full max-w-4xl flex-col gap-0 overflow-hidden p-0">
            <DialogHeader className="border-b px-6 pt-6 pb-4">
               <DialogTitle>Use From Media Library</DialogTitle>
            </DialogHeader>

            {/* Search + tabs toolbar */}
            <div className="flex flex-col gap-3 border-b px-6 py-4">
               <div className="relative">
                  <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                     ref={searchRef}
                     type="search"
                     placeholder="Search files…"
                     className="pl-9"
                     onChange={(e) => debouncedSearch(e.target.value)}
                  />
               </div>

               <div className="flex flex-wrap gap-1.5">
                  {tabs.map((tab) => (
                     <Button
                        key={tab.key}
                        size="sm"
                        type="button"
                        variant={activeTab === tab.key ? 'default' : 'ghost'}
                        onClick={() => handleTabChange(tab.key)}
                     >
                        {tab.label}
                     </Button>
                  ))}
               </div>
            </div>

            {/* Media grid */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">
               {loading ? (
                  <div className="flex h-48 items-center justify-center">
                     <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
               ) : !items || items.data.length === 0 ? (
                  <div className="flex h-48 flex-col items-center justify-center gap-2 text-muted-foreground">
                     <ImageIcon className="h-10 w-10 opacity-40" />
                     <p className="text-sm">No media items found.</p>
                  </div>
               ) : (
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                     {items.data.map((item) => (
                        <PickerCard
                           key={item.id}
                           item={item}
                           onSelect={handleSelect}
                           selected={multiple && selectedItems.some((i) => i.id === item.id)}
                           multiple={multiple}
                           copyMode={copyMode}
                        />
                     ))}
                  </div>
               )}
            </div>

            {/* Pagination footer */}
            {items && items.last_page > 1 && (
               <div className="flex items-center justify-between border-t px-6 py-3">
                  <span className="text-xs text-muted-foreground">
                     {items.from}–{items.to} of {items.total}
                  </span>
                  <div className="flex items-center gap-1">
                     <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7"
                        disabled={!items.prev_page_url}
                        onClick={() => setPage((p) => p - 1)}
                        type="button"
                     >
                        <ChevronLeft className="h-4 w-4" />
                     </Button>
                     <span className="min-w-[60px] text-center text-xs text-muted-foreground">
                        {items.current_page} / {items.last_page}
                     </span>
                     <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7"
                        disabled={!items.next_page_url}
                        onClick={() => setPage((p) => p + 1)}
                        type="button"
                     >
                        <ChevronRight className="h-4 w-4" />
                     </Button>
                  </div>
               </div>
            )}

            {/* Multi-select confirmation footer */}
            {multiple && (
               <div className="flex items-center justify-between border-t bg-muted/30 px-6 py-4">
                  <span className="text-sm font-medium text-muted-foreground">
                     {selectedItems.length} item
                     {selectedItems.length !== 1 && 's'} selected
                  </span>
                  <div className="flex gap-2">
                     <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                     >
                        Cancel
                     </Button>
                     <Button
                        type="button"
                        disabled={selectedItems.length === 0}
                        onClick={() => {
                           if (onSelectMultiple) {
                              onSelectMultiple(
                                 selectedItems.map((item) => ({
                                    id: item.id,
                                    url: item.url,
                                    name: item.name,
                                    group: item.group,
                                 })),
                              );
                           }
                           onOpenChange(false);
                        }}
                     >
                        Confirm Selection
                     </Button>
                  </div>
               </div>
            )}
         </DialogContent>
      </Dialog>
   );
}

// ---------------------------------------------------------------------------
// Individual picker card — a simplified version of MediaCard with
// a "Select" hover overlay instead of checkbox/archive/delete affordances.
// ---------------------------------------------------------------------------
interface PickerCardProps {
   item: MediaItemData;
   onSelect: (item: MediaItemData) => void;
   selected?: boolean;
   multiple?: boolean;
   copyMode?: boolean;
}

function PickerCard({ item, onSelect, selected, multiple, copyMode }: PickerCardProps) {
   const Icon = groupIcons[item.group];

   return (
      <div
         className={cn(
            'group relative cursor-pointer overflow-hidden rounded-lg border transition-colors hover:border-primary',
            selected && 'border-primary ring-2 ring-primary ring-offset-1',
         )}
      >
         {/* Thumbnail */}
         <div className="flex h-[120px] items-center justify-center overflow-hidden bg-muted">
            {item.group === 'images' ? (
               <img
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-cover"
               />
            ) : item.group === 'videos' ? (
               <video
                  src={item.url}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
               />
            ) : (
               <Icon className="size-14 text-muted-foreground" />
            )}

            {/* Hover overlay */}
            <div
               className={cn(
                  'absolute inset-0 flex items-center justify-center bg-black/50 transition-opacity',
                  selected
                     ? 'opacity-100'
                     : 'opacity-0 group-hover:opacity-100',
               )}
            >
               <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className={cn(
                     'flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-transform hover:scale-105 active:scale-95',
                     selected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-white text-black',
                  )}
               >
                  {copyMode ? (
                     <>
                        <Copy className="size-3.5" />
                        Copy URL
                     </>
                  ) : selected ? (
                     <>
                        <Check className="size-3.5" />
                        Selected
                     </>
                  ) : (
                     <>
                        {multiple ? <div className="size-3.5 rounded-sm border-2 border-current" /> : <Check className="size-3.5" />}
                        Select
                     </>
                  )}
               </button>
            </div>
         </div>

         {/* Footer info */}
         <div className="px-2 py-1.5">
            <p className="truncate text-xs font-medium" title={item.name}>
               {item.name}
            </p>
            <p className="text-[11px] text-muted-foreground">
               {item.formatted_size}
            </p>
         </div>
      </div>
   );
}
