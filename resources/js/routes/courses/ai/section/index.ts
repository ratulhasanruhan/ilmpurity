import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
export const edit = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

edit.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
edit.url = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
            sectionId: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
        sectionId: args.sectionId,
    }

    return edit.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
edit.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
const editForm = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
editForm.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

edit.form = editForm

const section = {
    edit: Object.assign(edit, edit),
}

export default section