import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
export const generate = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(args, options),
    method: 'post',
})

generate.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/thumbnail',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
generate.url = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { courseId: args }
    }

    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
    }

    return generate.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
generate.post = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
const generateForm = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
generateForm.post = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(args, options),
    method: 'post',
})

generate.form = generateForm

const thumbnail = {
    generate: Object.assign(generate, generate),
}

export default thumbnail