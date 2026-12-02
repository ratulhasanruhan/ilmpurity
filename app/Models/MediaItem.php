<?php

namespace App\Models;

use App\Enums\MediaGroup;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class MediaItem extends BaseModel
{
    use HasFactory;

    protected $fillable = [
        'media_folder_id',
        'uploaded_by',
        'name',
        'group',
        'disk',
        'path',
        'mime_type',
        'size',
        'archived_at',
    ];

    protected $casts = [
        'group' => MediaGroup::class,
        'size' => 'integer',
        'archived_at' => 'datetime',
    ];

    protected $appends = [
        'url',
        'formatted_size',
    ];

    protected static function booted(): void
    {
        parent::booted();

        static::deleting(function (self $item) {
            Storage::disk($item->disk)->delete($item->path);
        });
    }

    public function folder(): BelongsTo
    {
        return $this->belongsTo(MediaFolder::class, 'media_folder_id');
    }

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

    public function scopeGroup(Builder $query, MediaGroup $group): Builder
    {
        return $query->where('group', $group->value);
    }

    public function scopeArchived(Builder $query): Builder
    {
        return $query->whereNotNull('archived_at');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->whereNull('archived_at');
    }

    /**
     * Instructors only ever see the items they uploaded — everyone else
     * (admin, and the collaborative/administrative sub-types that share the
     * same `role=admin` column) sees the whole library.
     */
    public function scopeVisibleTo(Builder $query, User $user): Builder
    {
        if ($user->role === 'instructor') {
            return $query->where('uploaded_by', $user->id);
        }

        return $query;
    }

    public function getUrlAttribute(): string
    {
        return Storage::disk($this->disk)->url($this->path);
    }

    public function getFormattedSizeAttribute(): string
    {
        $bytes = (int) $this->size;

        if ($bytes < 1024) {
            return "{$bytes} B";
        }

        $units = ['KB', 'MB', 'GB', 'TB'];
        $value = $bytes;

        foreach ($units as $unit) {
            $value /= 1024;

            if ($value < 1024 || $unit === 'TB') {
                return round($value, 1).' '.$unit;
            }
        }

        return "{$bytes} B";
    }
}
