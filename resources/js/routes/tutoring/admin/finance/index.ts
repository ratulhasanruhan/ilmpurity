import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/finance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:22
* @route '/dashboard/tutoring/admin/finance'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::clawback
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:53
* @route '/dashboard/tutoring/admin/finance/{booking}/clawback'
*/
export const clawback = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: clawback.url(args, options),
    method: 'post',
})

clawback.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/finance/{booking}/clawback',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::clawback
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:53
* @route '/dashboard/tutoring/admin/finance/{booking}/clawback'
*/
clawback.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { booking: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'uuid' in args) {
        args = { booking: args.uuid }
    }

    if (Array.isArray(args)) {
        args = {
            booking: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        booking: typeof args.booking === 'object'
        ? args.booking.uuid
        : args.booking,
    }

    return clawback.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::clawback
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:53
* @route '/dashboard/tutoring/admin/finance/{booking}/clawback'
*/
clawback.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: clawback.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::clawback
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:53
* @route '/dashboard/tutoring/admin/finance/{booking}/clawback'
*/
const clawbackForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: clawback.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\FinanceController::clawback
* @see Modules/TutorBooking/app/Http/Controllers/Admin/FinanceController.php:53
* @route '/dashboard/tutoring/admin/finance/{booking}/clawback'
*/
clawbackForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: clawback.url(args, options),
    method: 'post',
})

clawback.form = clawbackForm

const finance = {
    index: Object.assign(index, index),
    clawback: Object.assign(clawback, clawback),
}

export default finance