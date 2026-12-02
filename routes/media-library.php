<?php

use App\Http\Controllers\MediaFolderController;
use App\Http\Controllers\MediaLibraryController;
use Illuminate\Support\Facades\Route;

Route::prefix('dashboard')->group(function () {
    Route::get('media-library', [MediaLibraryController::class, 'index'])->name('media-library.index');
    Route::get('media-library/picker', [MediaLibraryController::class, 'picker'])->name('media-library.picker');
    Route::post('media-library', [MediaLibraryController::class, 'store'])->name('media-library.store');
    Route::post('media-library/from-upload', [MediaLibraryController::class, 'storeFromUpload'])->name('media-library.store-from-upload');

    // Static-path bulk actions must stay above media-library/{mediaItem}
    // below — otherwise e.g. "bulk-destroy" gets bound as the {mediaItem} id.
    Route::patch('media-library/bulk-archive', [MediaLibraryController::class, 'bulkArchive'])->name('media-library.bulk-archive');
    Route::patch('media-library/bulk-restore', [MediaLibraryController::class, 'bulkRestore'])->name('media-library.bulk-restore');
    Route::patch('media-library/bulk-move', [MediaLibraryController::class, 'bulkMove'])->name('media-library.bulk-move');
    Route::delete('media-library/bulk-destroy', [MediaLibraryController::class, 'bulkDestroy'])->name('media-library.bulk-destroy');

    Route::delete('media-library/{mediaItem}', [MediaLibraryController::class, 'destroy'])->name('media-library.destroy');

    Route::post('media-folders', [MediaFolderController::class, 'store'])->name('media-folders.store');
    Route::patch('media-folders/{mediaFolder}', [MediaFolderController::class, 'update'])->name('media-folders.update');
    Route::delete('media-folders/{mediaFolder}', [MediaFolderController::class, 'destroy'])->name('media-folders.destroy');
});
