import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/subjects',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:20
* @route '/dashboard/tutoring/admin/subjects'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
export const storeSubject = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSubject.url(options),
    method: 'post',
})

storeSubject.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/subjects',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
storeSubject.url = (options?: RouteQueryOptions) => {
    return storeSubject.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
storeSubject.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeSubject.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
const storeSubjectForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeSubject.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
storeSubjectForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeSubject.url(options),
    method: 'post',
})

storeSubject.form = storeSubjectForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
export const updateSubject = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateSubject.url(args, options),
    method: 'put',
})

updateSubject.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/subjects/{subject}',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
updateSubject.url = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { subject: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            subject: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        subject: typeof args.subject === 'object'
        ? args.subject.id
        : args.subject,
    }

    return updateSubject.definition.url
            .replace('{subject}', parsedArgs.subject.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
updateSubject.put = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateSubject.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
const updateSubjectForm = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateSubject.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateSubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
updateSubjectForm.put = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateSubject.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateSubject.form = updateSubjectForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroySubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
export const destroySubject = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroySubject.url(args, options),
    method: 'delete',
})

destroySubject.definition = {
    methods: ["delete"],
    url: '/dashboard/tutoring/admin/subjects/{subject}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroySubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
destroySubject.url = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subject: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { subject: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            subject: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        subject: typeof args.subject === 'object'
        ? args.subject.id
        : args.subject,
    }

    return destroySubject.definition.url
            .replace('{subject}', parsedArgs.subject.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroySubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
destroySubject.delete = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroySubject.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroySubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
const destroySubjectForm = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroySubject.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroySubject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
destroySubjectForm.delete = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroySubject.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroySubject.form = destroySubjectForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
export const storeCategory = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

storeCategory.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/subjects/categories',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
storeCategory.url = (options?: RouteQueryOptions) => {
    return storeCategory.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
storeCategory.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategory.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
const storeCategoryForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeCategory.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::storeCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
storeCategoryForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeCategory.url(options),
    method: 'post',
})

storeCategory.form = storeCategoryForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
export const updateCategory = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategory.url(args, options),
    method: 'put',
})

updateCategory.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/subjects/categories/{category}',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
updateCategory.url = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { category: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { category: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            category: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        category: typeof args.category === 'object'
        ? args.category.id
        : args.category,
    }

    return updateCategory.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
updateCategory.put = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategory.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
const updateCategoryForm = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::updateCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
updateCategoryForm.put = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateCategory.form = updateCategoryForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroyCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
export const destroyCategory = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategory.url(args, options),
    method: 'delete',
})

destroyCategory.definition = {
    methods: ["delete"],
    url: '/dashboard/tutoring/admin/subjects/categories/{category}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroyCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
destroyCategory.url = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { category: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { category: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            category: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        category: typeof args.category === 'object'
        ? args.category.id
        : args.category,
    }

    return destroyCategory.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroyCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
destroyCategory.delete = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategory.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroyCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
const destroyCategoryForm = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroyCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroyCategory
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
destroyCategoryForm.delete = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroyCategory.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroyCategory.form = destroyCategoryForm

const SubjectController = { index, storeSubject, updateSubject, destroySubject, storeCategory, updateCategory, destroyCategory }

export default SubjectController