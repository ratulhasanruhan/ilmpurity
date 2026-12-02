import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
export const edit = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

edit.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
edit.url = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            courseId: args[0],
            faqId: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        courseId: args.courseId,
        faqId: args.faqId,
    }

    return edit.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{faqId}', parsedArgs.faqId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
edit.post = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
const editForm = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
editForm.post = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

edit.form = editForm

const faq = {
    edit: Object.assign(edit, edit),
}

export default faq