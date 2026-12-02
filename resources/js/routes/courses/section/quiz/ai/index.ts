import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::update
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
export const update = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::update
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
update.url = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
            sectionId: args[1],
            quizId: args[2],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
        sectionId: args.sectionId,
        quizId: args.quizId,
    }

    return update.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace('{quizId}', parsedArgs.quizId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::update
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
update.post = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::update
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
const updateForm = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::update
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
updateForm.post = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

update.form = updateForm

const ai = {
    update: Object.assign(update, update),
}

export default ai