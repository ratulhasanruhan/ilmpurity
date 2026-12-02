import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/subjects/categories',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:45
* @route '/dashboard/tutoring/admin/subjects/categories'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
export const update = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/subjects/categories/{category}',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
update.url = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
update.put = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
const updateForm = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:52
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
updateForm.put = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
export const destroy = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/tutoring/admin/subjects/categories/{category}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
destroy.url = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{category}', parsedArgs.category.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
destroy.delete = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
const destroyForm = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:59
* @route '/dashboard/tutoring/admin/subjects/categories/{category}'
*/
destroyForm.delete = (args: { category: number | { id: number } } | [category: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const categories = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default categories