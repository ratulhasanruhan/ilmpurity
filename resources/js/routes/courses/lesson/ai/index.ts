import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
export const edit = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

edit.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/lessons/{lessonId}/ai',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
edit.url = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
            lessonId: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
        lessonId: args.lessonId,
    }

    return edit.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{lessonId}', parsedArgs.lessonId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
edit.post = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
const editForm = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
editForm.post = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

edit.form = editForm

const ai = {
    edit: Object.assign(edit, edit),
}

export default ai