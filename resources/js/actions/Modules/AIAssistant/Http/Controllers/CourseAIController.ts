import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:62
* @route '/dashboard/courses/ai/generate'
*/
export const generate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

generate.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/generate',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:62
* @route '/dashboard/courses/ai/generate'
*/
generate.url = (options?: RouteQueryOptions) => {
    return generate.definition.url + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:62
* @route '/dashboard/courses/ai/generate'
*/
generate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:62
* @route '/dashboard/courses/ai/generate'
*/
const generateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generate
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:62
* @route '/dashboard/courses/ai/generate'
*/
generateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

generate.form = generateForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:235
* @route '/dashboard/courses/ai/{id}/edit'
*/
export const edit = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

edit.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{id}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:235
* @route '/dashboard/courses/ai/{id}/edit'
*/
edit.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return edit.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:235
* @route '/dashboard/courses/ai/{id}/edit'
*/
edit.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:235
* @route '/dashboard/courses/ai/{id}/edit'
*/
const editForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::edit
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:235
* @route '/dashboard/courses/ai/{id}/edit'
*/
editForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: edit.url(args, options),
    method: 'post',
})

edit.form = editForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateThumbnail
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
export const generateThumbnail = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateThumbnail.url(args, options),
    method: 'post',
})

generateThumbnail.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/thumbnail',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateThumbnail
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
generateThumbnail.url = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return generateThumbnail.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateThumbnail
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
generateThumbnail.post = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateThumbnail.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateThumbnail
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
const generateThumbnailForm = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateThumbnail.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateThumbnail
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:752
* @route '/dashboard/courses/ai/{courseId}/thumbnail'
*/
generateThumbnailForm.post = (args: { courseId: string | number } | [courseId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateThumbnail.url(args, options),
    method: 'post',
})

generateThumbnail.form = generateThumbnailForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editSection
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
export const editSection = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editSection.url(args, options),
    method: 'post',
})

editSection.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editSection
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
editSection.url = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions) => {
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

    return editSection.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editSection
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
editSection.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editSection.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editSection
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
const editSectionForm = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editSection.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editSection
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:286
* @route '/dashboard/courses/ai/{courseId}/section/{sectionId}/edit'
*/
editSectionForm.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editSection.url(args, options),
    method: 'post',
})

editSection.form = editSectionForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editFaq
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
export const editFaq = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editFaq.url(args, options),
    method: 'post',
})

editFaq.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editFaq
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
editFaq.url = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions) => {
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

    return editFaq.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{faqId}', parsedArgs.faqId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editFaq
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
editFaq.post = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editFaq.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editFaq
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
const editFaqForm = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editFaq.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editFaq
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:319
* @route '/dashboard/courses/ai/{courseId}/faq/{faqId}/edit'
*/
editFaqForm.post = (args: { courseId: string | number, faqId: string | number } | [courseId: string | number, faqId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editFaq.url(args, options),
    method: 'post',
})

editFaq.form = editFaqForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editOutcome
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
export const editOutcome = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editOutcome.url(args, options),
    method: 'post',
})

editOutcome.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editOutcome
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
editOutcome.url = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions) => {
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

    return editOutcome.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{outcomeId}', parsedArgs.outcomeId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editOutcome
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
editOutcome.post = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editOutcome.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editOutcome
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
const editOutcomeForm = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editOutcome.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editOutcome
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:355
* @route '/dashboard/courses/ai/{courseId}/outcome/{outcomeId}/edit'
*/
editOutcomeForm.post = (args: { courseId: string | number, outcomeId: string | number } | [courseId: string | number, outcomeId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editOutcome.url(args, options),
    method: 'post',
})

editOutcome.form = editOutcomeForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editRequirement
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
export const editRequirement = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editRequirement.url(args, options),
    method: 'post',
})

editRequirement.definition = {
    methods: ["post"],
    url: '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editRequirement
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
editRequirement.url = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions) => {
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

    return editRequirement.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{requirementId}', parsedArgs.requirementId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editRequirement
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
editRequirement.post = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editRequirement.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editRequirement
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
const editRequirementForm = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editRequirement.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editRequirement
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:388
* @route '/dashboard/courses/ai/{courseId}/requirement/{requirementId}/edit'
*/
editRequirementForm.post = (args: { courseId: string | number, requirementId: string | number } | [courseId: string | number, requirementId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editRequirement.url(args, options),
    method: 'post',
})

editRequirement.form = editRequirementForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
export const generateSectionQuiz = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateSectionQuiz.url(args, options),
    method: 'post',
})

generateSectionQuiz.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
generateSectionQuiz.url = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions) => {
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

    return generateSectionQuiz.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
generateSectionQuiz.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateSectionQuiz.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
const generateSectionQuizForm = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateSectionQuiz.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:554
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/quiz'
*/
generateSectionQuizForm.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateSectionQuiz.url(args, options),
    method: 'post',
})

generateSectionQuiz.form = generateSectionQuizForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::refineSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
export const refineSectionQuiz = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: refineSectionQuiz.url(args, options),
    method: 'post',
})

refineSectionQuiz.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::refineSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
refineSectionQuiz.url = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions) => {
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

    return refineSectionQuiz.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace('{quizId}', parsedArgs.quizId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::refineSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
refineSectionQuiz.post = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: refineSectionQuiz.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::refineSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
const refineSectionQuizForm = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: refineSectionQuiz.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::refineSectionQuiz
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:639
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/quizzes/{quizId}/ai'
*/
refineSectionQuizForm.post = (args: { courseId: string | number, sectionId: string | number, quizId: string | number } | [courseId: string | number, sectionId: string | number, quizId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: refineSectionQuiz.url(args, options),
    method: 'post',
})

refineSectionQuiz.form = refineSectionQuizForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
export const generateTextLesson = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateTextLesson.url(args, options),
    method: 'post',
})

generateTextLesson.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
generateTextLesson.url = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions) => {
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

    return generateTextLesson.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{sectionId}', parsedArgs.sectionId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
generateTextLesson.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateTextLesson.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
const generateTextLessonForm = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateTextLesson.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::generateTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:421
* @route '/dashboard/courses/{courseId}/sections/{sectionId}/ai/lesson'
*/
generateTextLessonForm.post = (args: { courseId: string | number, sectionId: string | number } | [courseId: string | number, sectionId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generateTextLesson.url(args, options),
    method: 'post',
})

generateTextLesson.form = generateTextLessonForm

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
export const editTextLesson = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editTextLesson.url(args, options),
    method: 'post',
})

editTextLesson.definition = {
    methods: ["post"],
    url: '/dashboard/courses/{courseId}/lessons/{lessonId}/ai',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
editTextLesson.url = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions) => {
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

    return editTextLesson.definition.url
            .replace('{courseId}', parsedArgs.courseId.toString())
            .replace('{lessonId}', parsedArgs.lessonId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
editTextLesson.post = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: editTextLesson.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
const editTextLessonForm = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editTextLesson.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\CourseAIController::editTextLesson
* @see Modules/AIAssistant/app/Http/Controllers/CourseAIController.php:498
* @route '/dashboard/courses/{courseId}/lessons/{lessonId}/ai'
*/
editTextLessonForm.post = (args: { courseId: string | number, lessonId: string | number } | [courseId: string | number, lessonId: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: editTextLesson.url(args, options),
    method: 'post',
})

editTextLesson.form = editTextLessonForm

const CourseAIController = { generate, edit, generateThumbnail, editSection, editFaq, editOutcome, editRequirement, generateSectionQuiz, refineSectionQuiz, generateTextLesson, editTextLesson }

export default CourseAIController