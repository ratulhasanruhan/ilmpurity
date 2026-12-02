import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
export const generate = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(args, options),
    method: 'post',
})

generate.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
generate.url = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions) => {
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

    return generate.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
generate.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
const generateForm = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
generateForm.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(args, options),
    method: 'post',
})

generate.form = generateForm

const lesson = {
    generate: Object.assign(generate, generate),
}

export default lesson