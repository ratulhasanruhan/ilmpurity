<?php

namespace Modules\TutorBooking\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Modules\TutorBooking\Database\Factories\SubjectCategoryFactory;

class SubjectCategory extends Model
{
    use HasFactory;

    protected $table = 'tutoring_subject_categories';

    protected $fillable = ['name', 'slug', 'sort_order', 'is_active'];

    protected $casts = ['is_active' => 'boolean'];

    protected static function newFactory(): SubjectCategoryFactory
    {
        return SubjectCategoryFactory::new();
    }

    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class, 'category_id')->orderBy('sort_order')->orderBy('name');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('name');
    }
}
