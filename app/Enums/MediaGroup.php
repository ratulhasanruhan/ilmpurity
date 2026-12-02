<?php

namespace App\Enums;

enum MediaGroup: string
{
    case VIDEOS = 'videos';
    case IMAGES = 'images';
    case DOCUMENTS = 'documents';
    case COMPRESSED = 'compressed';

    public function getLabel(): string
    {
        return match ($this) {
            self::VIDEOS => 'Videos',
            self::IMAGES => 'Images',
            self::DOCUMENTS => 'Documents',
            self::COMPRESSED => 'Compressed',
        };
    }

    /**
     * Groups uploaded via the chunked multipart flow instead of a single
     * synchronous request — large enough that a single POST would exceed
     * this server's upload_max_filesize/post_max_size.
     *
     * @return array<int, self>
     */
    public static function chunked(): array
    {
        return [self::VIDEOS, self::COMPRESSED];
    }
}
