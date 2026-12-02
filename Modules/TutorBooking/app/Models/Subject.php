<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Modules\TutorBooking\Database\Factories\SubjectFactory;

class Subject extends Model
{
    use HasFactory;

    protected $table = 'tutoring_subjects';

    protected $fillable = ['category_id', 'name', 'slug', 'sort_order', 'is_active'];

    protected $casts = ['is_active' => 'boolean'];

    protected static function newFactory(): SubjectFactory
    {
        return SubjectFactory::new();
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(SubjectCategory::class, 'category_id');
    }

    public function profiles(): BelongsToMany
    {
        return $this->belongsToMany(TutorProfile::class, 'tutoring_profile_subject', 'subject_id', 'profile_id')
            ->withPivot(['level', 'rate_override_minor'])
            ->withTimestamps();
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }
}
