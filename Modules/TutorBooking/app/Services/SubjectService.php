<?php

namespace Modules\TutorBooking\Services;

use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\SubjectCategory;

/**
 * Admin-managed subject taxonomy: categories that group subjects.
 */
class SubjectService
{
    /**
     * @param  array{name: string, slug?: string|null, sort_order?: int|null, is_active?: bool|null}  $data
     */
    public function saveCategory(array $data, ?SubjectCategory $category = null): SubjectCategory
    {
        $category ??= new SubjectCategory;

        $category->fill([
            'name' => $data['name'],
            'slug' => $this->uniqueSlug(SubjectCategory::class, $data['slug'] ?? '', $data['name'], $category->id),
            'sort_order' => $data['sort_order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ])->save();

        return $category;
    }

    /**
     * @throws ValidationException
     */
    public function deleteCategory(SubjectCategory $category): void
    {
        if ($category->subjects()->exists()) {
            throw ValidationException::withMessages(['category' => 'Move or delete the subjects in this category first.']);
        }

        $category->delete();
    }

    /**
     * @param  array{category_id: int, name: string, slug?: string|null, sort_order?: int|null, is_active?: bool|null}  $data
     */
    public function saveSubject(array $data, ?Subject $subject = null): Subject
    {
        $subject ??= new Subject;

        $subject->fill([
            'category_id' => $data['category_id'],
            'name' => $data['name'],
            'slug' => $this->uniqueSlug(Subject::class, $data['slug'] ?? '', $data['name'], $subject->id),
            'sort_order' => $data['sort_order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ])->save();

        return $subject;
    }

    /**
     * @throws ValidationException
     */
    public function deleteSubject(Subject $subject): void
    {
        if ($subject->profiles()->exists()) {
            throw ValidationException::withMessages(['subject' => 'Tutors teach this subject. Deactivate it instead of deleting it.']);
        }

        $subject->delete();
    }

    /**
     * @param  class-string<SubjectCategory|Subject>  $model
     */
    private function uniqueSlug(string $model, string $requested, string $name, ?int $ignoreId): string
    {
        $base = Str::slug($requested !== '' ? $requested : $name) ?: 'subject';
        $slug = $base;
        $suffix = 2;

        while ($model::query()->where('slug', $slug)->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))->exists()) {
            $slug = $base.'-'.$suffix++;
        }

        return $slug;
    }
}
