<?php

namespace Modules\TutorBooking\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Modules\TutorBooking\Http\Requests\SaveSubjectCategoryRequest;
use Modules\TutorBooking\Http\Requests\SaveSubjectRequest;
use Modules\TutorBooking\Models\Subject;
use Modules\TutorBooking\Models\SubjectCategory;
use Modules\TutorBooking\Services\SubjectService;

class SubjectController extends Controller
{
    public function __construct(private readonly SubjectService $subjects) {}

    public function index(): Response
    {
        $categories = SubjectCategory::query()
            ->ordered()
            ->with(['subjects' => fn ($query) => $query->withCount('profiles')])
            ->get()
            ->map(fn (SubjectCategory $category) => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'sort_order' => $category->sort_order,
                'is_active' => $category->is_active,
                'subjects' => $category->subjects->map(fn (Subject $subject) => [
                    'id' => $subject->id,
                    'name' => $subject->name,
                    'slug' => $subject->slug,
                    'sort_order' => $subject->sort_order,
                    'is_active' => $subject->is_active,
                    'tutors_count' => $subject->profiles_count,
                ])->all(),
            ]);

        return Inertia::render('TutorBooking/admin/subjects', ['categories' => $categories]);
    }

    public function storeCategory(SaveSubjectCategoryRequest $request): RedirectResponse
    {
        $this->subjects->saveCategory($request->validated());

        return back()->with('success', 'Category created.');
    }

    public function updateCategory(SaveSubjectCategoryRequest $request, SubjectCategory $category): RedirectResponse
    {
        $this->subjects->saveCategory($request->validated(), $category);

        return back()->with('success', 'Category updated.');
    }

    public function destroyCategory(SubjectCategory $category): RedirectResponse
    {
        return $this->attempt(fn () => $this->subjects->deleteCategory($category), 'Category deleted.');
    }

    public function storeSubject(SaveSubjectRequest $request): RedirectResponse
    {
        $this->subjects->saveSubject($request->validated());

        return back()->with('success', 'Subject created.');
    }

    public function updateSubject(SaveSubjectRequest $request, Subject $subject): RedirectResponse
    {
        $this->subjects->saveSubject($request->validated(), $subject);

        return back()->with('success', 'Subject updated.');
    }

    public function destroySubject(Subject $subject): RedirectResponse
    {
        return $this->attempt(fn () => $this->subjects->deleteSubject($subject), 'Subject deleted.');
    }

    private function attempt(callable $action, string $success): RedirectResponse
    {
        try {
            $action();
        } catch (ValidationException $exception) {
            return back()->with('error', collect($exception->errors())->flatten()->first());
        }

        return back()->with('success', $success);
    }
}
