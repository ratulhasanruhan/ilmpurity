import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/bookings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:23
* @route '/dashboard/tutoring/admin/bookings'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:66
* @route '/dashboard/tutoring/admin/bookings/{booking}/cancel'
*/
export const cancel = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/bookings/{booking}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:66
* @route '/dashboard/tutoring/admin/bookings/{booking}/cancel'
*/
cancel.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return cancel.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:66
* @route '/dashboard/tutoring/admin/bookings/{booking}/cancel'
*/
cancel.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:66
* @route '/dashboard/tutoring/admin/bookings/{booking}/cancel'
*/
const cancelForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: cancel.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Admin/BookingController.php:66
* @route '/dashboard/tutoring/admin/bookings/{booking}/cancel'
*/
cancelForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: cancel.url(args, options),
    method: 'post',
})

cancel.form = cancelForm

/**
* @route '/dashboard/tutoring/admin/bookings/{booking}/refunded'
*/
export const refunded = (booking: string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: refunded.url(booking, options),
    method: 'post',
})

refunded.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/bookings/{booking}/refunded',
} satisfies RouteDefinition<["post"]>

refunded.url = (booking: string | number, options?: RouteQueryOptions) =>
    refunded.definition.url
        .replace('{booking}', String(booking))
        .replace(/\/+$/, '') + queryParams(options)

refunded.post = refunded

const bookings = {
    index: Object.assign(index, index),
    cancel: Object.assign(cancel, cancel),
    refunded: Object.assign(refunded, refunded),
}

export default bookings