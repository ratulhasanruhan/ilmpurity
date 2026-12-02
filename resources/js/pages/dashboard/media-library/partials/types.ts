export type MediaGroupValue = 'videos' | 'images' | 'documents' | 'compressed';

export interface MediaGroupOption {
   value: MediaGroupValue;
   label: string;
}

export interface MediaFolder {
   id: number;
   name: string;
   items_count: number;
}

export interface MediaItemUploader {
   id: number;
   name: string;
}

export interface MediaItem {
   id: number;
   name: string;
   group: MediaGroupValue;
   mime_type: string | null;
   size: number;
   formatted_size: string;
   url: string;
   media_folder_id: number | null;
   uploaded_by: number | null;
   uploader?: MediaItemUploader | null;
   archived_at: string | null;
   created_at: string;
}

export interface MediaLibraryPageProps extends SharedData {
   items: Pagination<MediaItem>;
   folders: MediaFolder[];
   stats: Record<string, number>;
   tab: string;
   folderId: number | string | null;
   search: string | null;
   groups: MediaGroupOption[];
}
