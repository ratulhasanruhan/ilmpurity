<?php

namespace App\Services;

use App\Enums\MediaGroup;
use App\Models\ChunkedUpload;
use App\Models\MediaFolder;
use App\Models\MediaItem;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection as SupportCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;

class MediaLibraryService extends BaseService
{
    /**
     * Get all folders visible to the given user, with item counts.
     */
    public function getFolders(User $user): Collection
    {
        return MediaFolder::query()
            ->withCount(['items' => fn ($query) => $query->visibleTo($user)])
            ->get();
    }

    /**
     * Get a paginated, filtered listing of media items for the given user.
     */
    public function getItems(User $user, array $data): LengthAwarePaginator
    {
        $perPage = array_key_exists('per_page', $data) ? (int) $data['per_page'] : 20;
        $pageNumber = array_key_exists('page', $data) ? (int) $data['page'] : 1;

        $items = MediaItem::query()
            ->with(['folder', 'uploader'])
            ->visibleTo($user)
            ->searchWhen('name', $data, 'search')
            ->when(! empty($data['media_folder_id']), fn ($query) => $query->where('media_folder_id', $data['media_folder_id']))
            ->when(! empty($data['tab']) && $data['tab'] === 'archived', fn ($query) => $query->archived())
            ->when(! empty($data['tab']) && $data['tab'] !== 'archived' && $data['tab'] !== 'all', fn ($query) => $query->active()->group(MediaGroup::from($data['tab'])))
            ->when(empty($data['tab']) || $data['tab'] === 'all', fn ($query) => $query->active());

        return $items->paginate($perPage, ['*'], 'page', $pageNumber);
    }

    /**
     * Get counts per tab (all / one per group / archived) for the given
     * user, scoped to the currently selected folder (if any) so the badges
     * match what the grid is actually showing.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, int>
     */
    public function getStats(User $user, array $data): array
    {
        $base = MediaItem::query()
            ->visibleTo($user)
            ->when(! empty($data['media_folder_id']), fn ($query) => $query->where('media_folder_id', $data['media_folder_id']));

        $stats = [
            'all' => (clone $base)->active()->count(),
            'archived' => (clone $base)->archived()->count(),
        ];

        foreach (MediaGroup::cases() as $group) {
            $stats[$group->value] = (clone $base)->active()->group($group)->count();
        }

        return $stats;
    }

    /**
     * Store a synchronously-uploaded file (Documents, or a single Image).
     */
    public function storeItem(User $user, UploadedFile $file, MediaGroup $group, ?int $folderId): MediaItem
    {
        return DB::transaction(fn () => $this->createItem($user, $file, $group, $folderId), 5);
    }

    /**
     * Store several synchronously-uploaded images from one request — the
     * upload dialog's multi-select lets the user pick up to 4 at once.
     *
     * @param  array<int, UploadedFile>  $files
     * @return SupportCollection<int, MediaItem>
     */
    public function storeItems(User $user, array $files, MediaGroup $group, ?int $folderId): SupportCollection
    {
        return DB::transaction(
            fn () => collect($files)->map(fn (UploadedFile $file) => $this->createItem($user, $file, $group, $folderId)),
            5,
        );
    }

    private function createItem(User $user, UploadedFile $file, MediaGroup $group, ?int $folderId): MediaItem
    {
        $disk = config('media-library.disk_name');
        $path = $file->store("media-library/{$group->value}", $disk);

        return MediaItem::create([
            'media_folder_id' => $folderId,
            'uploaded_by' => $user->id,
            'name' => $file->getClientOriginalName(),
            'group' => $group,
            'disk' => $disk,
            'path' => $path,
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
        ]);
    }

    /**
     * Link a completed chunked upload (Videos/Compressed) to a new media
     * item — the file already lives on disk, so nothing is re-uploaded.
     */
    public function storeItemFromChunkedUpload(User $user, ChunkedUpload $upload, MediaGroup $group, ?int $folderId): MediaItem
    {
        return DB::transaction(fn () => MediaItem::create([
            'media_folder_id' => $folderId,
            'uploaded_by' => $user->id,
            'name' => $upload->original_filename,
            'group' => $group,
            'disk' => $upload->disk,
            'path' => $upload->file_path,
            'mime_type' => $upload->mime_type,
            // ChunkedUpload::size is stored in KB (ChunkedUploaderInput sends
            // `file.size / 1024` as `filesize`) — MediaItem::size is bytes
            // everywhere else (matches UploadedFile::getSize() on the
            // synchronous path), so it needs converting here.
            'size' => $upload->size * 1024,
        ]), 5);
    }

    public function createFolder(User $user, string $name): MediaFolder
    {
        return MediaFolder::create([
            'name' => $name,
            'created_by' => $user->id,
        ]);
    }

    public function renameFolder(MediaFolder $folder, string $name): MediaFolder
    {
        $folder->update(['name' => $name]);

        return $folder->fresh();
    }

    /**
     * Delete a folder — its items are uncategorized, not deleted.
     */
    public function deleteFolder(MediaFolder $folder): bool
    {
        return DB::transaction(function () use ($folder) {
            $folder->items()->update(['media_folder_id' => null]);

            return $folder->delete();
        }, 5);
    }

    /**
     * @param  array<int, int>  $ids
     */
    public function archiveItems(User $user, array $ids): void
    {
        $this->eachAuthorized($user, $ids, fn (MediaItem $item) => $item->update(['archived_at' => now()]));
    }

    /**
     * @param  array<int, int>  $ids
     */
    public function restoreItems(User $user, array $ids): void
    {
        $this->eachAuthorized($user, $ids, fn (MediaItem $item) => $item->update(['archived_at' => null]));
    }

    /**
     * @param  array<int, int>  $ids
     */
    public function moveItems(User $user, array $ids, ?int $folderId): void
    {
        $this->eachAuthorized($user, $ids, fn (MediaItem $item) => $item->update(['media_folder_id' => $folderId]));
    }

    /**
     * @param  array<int, int>  $ids
     */
    public function deleteItems(User $user, array $ids): void
    {
        $this->eachAuthorized($user, $ids, fn (MediaItem $item) => $item->delete());
    }

    /**
     * Run a callback against every requested item after authorizing the
     * user can manage it — a bulk request containing an item the user
     * doesn't own aborts the whole batch with a 403 rather than silently
     * skipping it.
     *
     * @param  array<int, int>  $ids
     */
    private function eachAuthorized(User $user, array $ids, callable $callback): void
    {
        DB::transaction(function () use ($user, $ids, $callback) {
            MediaItem::query()->whereIn('id', $ids)->get()->each(function (MediaItem $item) use ($user, $callback) {
                Gate::forUser($user)->authorize('manage', $item);

                $callback($item);
            });
        }, 5);
    }
}
