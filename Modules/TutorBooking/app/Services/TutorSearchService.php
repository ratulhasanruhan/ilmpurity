<?php

namespace Modules\TutorBooking\Services;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Modules\TutorBooking\Models\SubjectCategory;
use Modules\TutorBooking\Models\TutorProfile;

/**
 * The public tutor directory: filters, sorting and the facets that drive them.
 */
class TutorSearchService
{
    public const SORTS = ['best', 'rating', 'price_asc', 'price_desc', 'newest'];

    public const PER_PAGE = 12;

    /**
     * @param  array{q?: string|null, subject?: string|null, category?: string|null, language?: string|null, min_rate?: numeric|null, max_rate?: numeric|null, min_rating?: numeric|null, sort?: string|null}  $filters
     * @return LengthAwarePaginator<int, TutorProfile>
     */
    public function search(array $filters): LengthAwarePaginator
    {
        $query = TutorProfile::query()
            ->approved()
            ->with(['user:id,name,photo', 'subjects:id,name,slug'])
            ->when($filters['q'] ?? null, function (Builder $query, string $term) {
                $like = '%'.addcslashes($term, '%_\\').'%';

                $query->where(function (Builder $query) use ($like) {
                    $query->where('headline', 'like', $like)
                        ->orWhereHas('user', fn (Builder $user) => $user->where('name', 'like', $like))
                        ->orWhereHas('subjects', fn (Builder $subject) => $subject->where('tutoring_subjects.name', 'like', $like));
                });
            })
            ->when($filters['subject'] ?? null, fn (Builder $query, string $slug) => $query->whereHas('subjects', fn (Builder $subject) => $subject->where('tutoring_subjects.slug', $slug)))
            ->when($filters['category'] ?? null, fn (Builder $query, string $slug) => $query->whereHas('subjects.category', fn (Builder $category) => $category->where('slug', $slug)))
            ->when($filters['language'] ?? null, fn (Builder $query, string $language) => $query->whereJsonContains('languages', $language))
            ->when(isset($filters['min_rate']) && $filters['min_rate'] !== '', fn (Builder $query) => $query->where('hourly_rate_minor', '>=', (int) round((float) $filters['min_rate'] * 100)))
            ->when(isset($filters['max_rate']) && $filters['max_rate'] !== '', fn (Builder $query) => $query->where('hourly_rate_minor', '<=', (int) round((float) $filters['max_rate'] * 100)))
            ->when(isset($filters['min_rating']) && $filters['min_rating'] !== '', fn (Builder $query) => $query->where('rating_avg', '>=', (float) $filters['min_rating']));

        $this->applySort($query, $filters['sort'] ?? 'best');

        return $query->paginate(self::PER_PAGE)->withQueryString();
    }

    /**
     * Categories (with their active subjects) and languages that approved
     * tutors actually offer, for the filter sidebar.
     *
     * @return array{categories: array<int, array<string, mixed>>, languages: array<int, string>}
     */
    public function facets(): array
    {
        $categories = SubjectCategory::query()
            ->active()
            ->ordered()
            ->with(['subjects' => fn ($query) => $query->active()])
            ->get()
            ->map(fn (SubjectCategory $category) => [
                'name' => $category->name,
                'slug' => $category->slug,
                'subjects' => $category->subjects->map(fn ($subject) => ['name' => $subject->name, 'slug' => $subject->slug])->all(),
            ])
            ->filter(fn (array $category) => $category['subjects'] !== [])
            ->values()
            ->all();

        $languages = TutorProfile::query()->approved()->pluck('languages')
            ->flatten()
            ->filter()
            ->unique()
            ->sort()
            ->values()
            ->all();

        return ['categories' => $categories, 'languages' => $languages];
    }

    private function applySort(Builder $query, string $sort): void
    {
        match ($sort) {
            'rating' => $query->orderByDesc('rating_avg')->orderByDesc('rating_count'),
            'price_asc' => $query->orderBy('hourly_rate_minor'),
            'price_desc' => $query->orderByDesc('hourly_rate_minor'),
            'newest' => $query->orderByDesc('approved_at'),
            // Featured tutors first, then the best rated and most experienced.
            default => $query
                ->orderByRaw('CASE WHEN featured_until IS NOT NULL AND featured_until > ? THEN 1 ELSE 0 END DESC', [now()])
                ->orderByDesc('rating_avg')
                ->orderByDesc('sessions_completed'),
        };

        $query->orderByDesc('id');
    }
}
