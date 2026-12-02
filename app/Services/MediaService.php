<?php

namespace App\Services;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\UploadedFile;

class MediaService extends BaseService
{
    public function getMediaByName(Model $model, string $name): ?string
    {
        $media = $model->getMedia('*', ['name' => $name])->first();

        return $media ? $media->getFullUrl() : null;
    }

    /**
     * Attach a new file (or set a picked URL) to the given model, deleting any
     * previous media stored under the same `$name` custom property.
     *
     * @param  UploadedFile|string|null  $image
     *                                           Pass an UploadedFile for a local upload (existing behaviour), or a
     *                                           URL string when the user picked an item from the Media Library
     *                                           — in that case no new file is uploaded; the URL is returned as-is.
     */
    public function addNewDeletePrev(Model $model, $image, ?string $name): string
    {
        // Media Library URL path — delete any previously attached file and
        // return the URL directly; nothing to upload.
        if (is_string($image)) {
            if ($name) {
                $prevMedia = $model->getMedia('*', ['name' => $name])->first();
                if ($prevMedia) {
                    $prevMedia->delete();
                }
            } else {
                if ($model->hasMedia()) {
                    $model->getMedia()->first()?->delete();
                }
            }

            return $image;
        }

        if ($name) {
            $prevMedia = $model->getMedia('*', ['name' => $name])->first();
            if ($prevMedia) {
                $prevMedia->delete();
            }

            $newMedia = $model
                ->addMedia($image)
                ->withCustomProperties(['name' => $name])
                ->toMediaCollection();
        } else {
            if ($model->hasMedia()) {
                $model->getMedia()->first()->delete();
            }

            $newMedia = $model
                ->addMedia($image)
                ->toMediaCollection();
        }

        return $newMedia->getFullUrl();
    }

    public function addSingleFile(Model $model, $image, ?string $name)
    {
        if ($name) {
            $newMedia = $model
                ->addMedia($image)
                ->withCustomProperties(['name' => $name])
                ->toMediaCollection();
        } else {
            $newMedia = $model
                ->addMedia($image)
                ->toMediaCollection();
        }

        return $newMedia->getFullUrl();
    }
}
