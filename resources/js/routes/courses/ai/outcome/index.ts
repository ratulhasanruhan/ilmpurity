import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
export const edit = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

edit.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
edit.url = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
            outcomeId: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
        outcomeId: args.outcomeId,
    }

    return edit.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{outcomeId}', parsedArgs.outcomeId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
edit.post = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
const editForm = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
editForm.post = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

edit.form = editForm

const outcome = {
    edit: Object.assign(edit, edit),
}

export default outcome