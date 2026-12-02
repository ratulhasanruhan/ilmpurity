import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/reviews',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:20
* @route '/dashboard/tutoring/admin/reviews'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::visibility
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:44
* @route '/dashboard/tutoring/admin/reviews/{review}/visibility'
*/
export const visibility = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: visibility.url(args, options),
    method: 'put',
})

visibility.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/reviews/{review}/visibility',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::visibility
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:44
* @route '/dashboard/tutoring/admin/reviews/{review}/visibility'
*/
visibility.url = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { review: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { review: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            review: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        review: typeof args.review === 'object'
        ? args.review.id
        : args.review,
    }

    return visibility.definition.url
            .replace('{review}', parsedArgs.review.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::visibility
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:44
* @route '/dashboard/tutoring/admin/reviews/{review}/visibility'
*/
visibility.put = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: visibility.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::visibility
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:44
* @route '/dashboard/tutoring/admin/reviews/{review}/visibility'
*/
const visibilityForm = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: visibility.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReviewController::visibility
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReviewController.php:44
* @route '/dashboard/tutoring/admin/reviews/{review}/visibility'
*/
visibilityForm.put = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: visibility.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

visibility.form = visibilityForm

const reviews = {
    index: Object.assign(index, index),
    visibility: Object.assign(visibility, visibility),
}

export default reviews