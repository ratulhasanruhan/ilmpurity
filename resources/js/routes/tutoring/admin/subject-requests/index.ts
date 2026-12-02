import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/subject-requests',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:16
* @route '/dashboard/tutoring/admin/subject-requests'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:34
* @route '/dashboard/tutoring/admin/subject-requests/{subjectRequest}'
*/
export const update = (args: { subjectRequest: number | { id: number } } | [subjectRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/subject-requests/{subjectRequest}',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:34
* @route '/dashboard/tutoring/admin/subject-requests/{subjectRequest}'
*/
update.url = (args: { subjectRequest: number | { id: number } } | [subjectRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { subjectRequest: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { subjectRequest: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            subjectRequest: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        subjectRequest: typeof args.subjectRequest === 'object'
        ? args.subjectRequest.id
        : args.subjectRequest,
    }

    return update.definition.url
            .replace('{subjectRequest}', parsedArgs.subjectRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:34
* @route '/dashboard/tutoring/admin/subject-requests/{subjectRequest}'
*/
update.put = (args: { subjectRequest: number | { id: number } } | [subjectRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:34
* @route '/dashboard/tutoring/admin/subject-requests/{subjectRequest}'
*/
const updateForm = (args: { subjectRequest: number | { id: number } } | [subjectRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SubjectRequestController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SubjectRequestController.php:34
* @route '/dashboard/tutoring/admin/subject-requests/{subjectRequest}'
*/
updateForm.put = (args: { subjectRequest: number | { id: number } } | [subjectRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const subjectRequests = {
    index: Object.assign(index, index),
    update: Object.assign(update, update),
}

export default subjectRequests