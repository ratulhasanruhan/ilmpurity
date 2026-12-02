<?php

namespace App\Http\Controllers;

use App\Http\Requests\MediaFolderRequest;
use App\Models\MediaFolder;
use App\Services\MediaLibraryService;
use Illuminate\Http\RedirectResponse;

class MediaFolderController extends Controller
{
    public function __construct(
        private MediaLibraryService $mediaLibraryService
    ) {}

    /**
     * Store a newly created folder.
     */
    public function store(MediaFolderRequest $request): RedirectResponse
    {
        $this->mediaLibraryService->createFolder($request->user(), $request->validated('name'));

        return back()->with('success', 'Folder created successfully.');
    }

    /**
     * Rename the specified folder.
     */
    public function update(MediaFolderRequest $request, MediaFolder $mediaFolder): RedirectResponse
    {
        $this->mediaLibraryService->renameFolder($mediaFolder, $request->validated('name'));

        return back()->with('success', 'Folder renamed successfully.');
    }

    /**
     * Remove the specified folder. Its items are uncategorized, not deleted.
     */
    public function destroy(MediaFolder $mediaFolder): RedirectResponse
    {
        $this->mediaLibraryService->deleteFolder($mediaFolder);

        return back()->with('success', 'Folder deleted successfully.');
    }
}
