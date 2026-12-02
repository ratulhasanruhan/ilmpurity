import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
export const edit = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

edit.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
edit.url = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
            requirementId: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
        requirementId: args.requirementId,
    }

    return edit.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{requirementId}', parsedArgs.requirementId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
edit.post = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
const editForm = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
editForm.post = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

edit.form = editForm

const requirement = {
    edit: Object.assign(edit, edit),
}

export default requirement