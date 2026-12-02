import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import lesson from './lesson'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::quiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
export const quiz = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: quiz.url(args, options),
    method: 'post',
})

quiz.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::quiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
quiz.url = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions) => {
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

    return quiz.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::quiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
quiz.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: quiz.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::quiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
const quizForm = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: quiz.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::quiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
quizForm.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: quiz.url(args, options),
    method: 'post',
})

quiz.form = quizForm

const ai = {
    quiz: Object.assign(quiz, quiz),
    lesson: Object.assign(lesson, lesson),
}

export default ai