import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
import categories from './categories'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/subjects',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::store
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:64
* @route '/dashboard/tutoring/admin/subjects'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
export const update = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/subjects/{subject}',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
update.url = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{subject}', parsedArgs.subject.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
update.put = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
const updateForm = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:71
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
updateForm.put = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
export const destroy = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/tutoring/admin/subjects/{subject}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
destroy.url = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{subject}', parsedArgs.subject.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
destroy.delete = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
const destroyForm = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectController.php:78
* @route '/dashboard/tutoring/admin/subjects/{subject}'
*/
destroyForm.delete = (args: { subject: number | { id: number } } | [subject: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const subjects = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    categories: Object.assign(categories, categories),
}

export default subjects