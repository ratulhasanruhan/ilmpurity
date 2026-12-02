<?php

namespace App\Http\Controllers;

use App\Enums\MediaGroup;
use App\Http\Requests\MediaItemBulkRequest;
use App\Http\Requests\MoveMediaItemsRequest;
use App\Http\Requests\StoreMediaItemFromUploadRequest;
use App\Http\Requests\StoreMediaItemRequest;
use App\Models\ChunkedUpload;
use App\Models\MediaItem;
use App\Services\MediaLibraryService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class MediaLibraryController extends Controller
{
    public function __construct(
        private MediaLibraryService $mediaLibraryService
    ) {}

    /**
     * Display the media library.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('dashboard/media-library/index', [
            'items' => $this->mediaLibraryService->getItems($user, $request->all()),
            'folders' => $this->mediaLibraryService->getFolders($user),
            'stats' => $this->mediaLibraryService->getStats($user, $request->all()),
            'tab' => $request->input('tab', 'all'),
            'folderId' => $request->input('media_folder_id'),
            'search' => $request->input('search'),
            'groups' => collect(MediaGroup::cases())->map(fn (MediaGroup $group) => [
                'value' => $group->value,
                'label' => $group->getLabel(),
            ]),
        ]);
    }

    /**
     * Lightweight JSON endpoint for the global Media Picker dialog.
     *
     * Returns a paginated list of the authenticated user's non-archived media
     * items. Accepts the same `search`, `tab`, `page`, and `per_page` query
     * params as `index()` — but returns JSON instead of an Inertia response,
     * so the dialog can fetch in the background from any page without
     * triggering a full navigation.
     */
    public function picker(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'items' => $this->mediaLibraryService->getItems($user, $request->all()),
        ]);
    }

    /**
     * Store a synchronously-uploaded file: several Images at once (the
     * upload dialog's multi-select), or a single Document.
     */
    public function store(StoreMediaItemRequest $request): RedirectResponse
    {
        $group = MediaGroup::from($request->validated('group'));
        $folderId = $request->validated('media_folder_id');

        if ($group === MediaGroup::IMAGES) {
            $this->mediaLibraryService->storeItems($request->user(), $request->file('files'), $group, $folderId);
        } else {
            $this->mediaLibraryService->storeItem($request->user(), $request->file('file'), $group, $folderId);
        }

        return back()->with('success', 'File uploaded successfully.');
    }

    /**
     * Link a completed chunked upload (Videos/Compressed) to a new media item.
     */
    public function storeFromUpload(StoreMediaItemFromUploadRequest $request): RedirectResponse
    {
        $upload = ChunkedUpload::where('user_id', Auth::id())
            ->where('status', 'completed')
            ->findOrFail($request->validated('upload_id'));

        $this->mediaLibraryService->storeItemFromChunkedUpload(
            $request->user(),
            $upload,
            MediaGroup::from($request->validated('group')),
            $request->validated('media_folder_id'),
        );

        return back()->with('success', 'File uploaded successfully.');
    }

    /**
     * Remove the specified media item.
     */
    public function destroy(MediaItem $mediaItem): RedirectResponse
    {
        Gate::authorize('manage', $mediaItem);

        $mediaItem->delete();

        return back()->with('success', 'Media item deleted successfully.');
    }

    public function bulkArchive(MediaItemBulkRequest $request): RedirectResponse
    {
        $this->mediaLibraryService->archiveItems($request->user(), $request->validated('ids'));

        return back()->with('success', 'Media items archived successfully.');
    }

    public function bulkRestore(MediaItemBulkRequest $request): RedirectResponse
    {
        $this->mediaLibraryService->restoreItems($request->user(), $request->validated('ids'));

        return back()->with('success', 'Media items restored successfully.');
    }

    public function bulkMove(MoveMediaItemsRequest $request): RedirectResponse
    {
        $this->mediaLibraryService->moveItems($request->user(), $request->validated('ids'), $request->validated('media_folder_id'));

        return back()->with('success', 'Media items moved successfully.');
    }

    public function bulkDestroy(MediaItemBulkRequest $request): RedirectResponse
    {
        $this->mediaLibraryService->deleteItems($request->user(), $request->validated('ids'));

        return back()->with('success', 'Media items deleted successfully.');
    }
}
