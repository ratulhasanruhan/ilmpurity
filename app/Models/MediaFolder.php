<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MediaFolder extends BaseModel
{
    use HasFactory;

    protected $fillable = [
        'name',
        'created_by',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(MediaItem::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
