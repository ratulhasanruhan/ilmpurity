<?php

namespace App\Policies;

use App\Models\MediaItem;
use App\Models\User;

class MediaItemPolicy
{
    /**
     * Whether the user may view/rename/move/archive/delete this item.
     * Admins (and the collaborative/administrative sub-types, which share
     * the same `role=admin` column) manage the whole library; instructors
     * only manage items they uploaded themselves.
     */
    public function manage(User $user, MediaItem $mediaItem): bool
    {
        return $user->role === 'admin' || $mediaItem->uploaded_by === $user->id;
    }
}
