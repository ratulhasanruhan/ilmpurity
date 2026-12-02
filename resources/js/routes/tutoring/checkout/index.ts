import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
export const show = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/tutoring/checkout/{booking}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
show.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
show.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
show.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
const showForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
showForm.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:119
* @route '/tutoring/checkout/{booking}'
*/
showForm.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::credit
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:148
* @route '/tutoring/checkout/{booking}/credit'
*/
export const credit = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: credit.url(args, options),
    method: 'post',
})

credit.definition = {
    methods: ["post"],
    url: '/tutoring/checkout/{booking}/credit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::credit
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:148
* @route '/tutoring/checkout/{booking}/credit'
*/
credit.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return credit.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::credit
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:148
* @route '/tutoring/checkout/{booking}/credit'
*/
credit.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: credit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::credit
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:148
* @route '/tutoring/checkout/{booking}/credit'
*/
const creditForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: credit.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::credit
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:148
* @route '/tutoring/checkout/{booking}/credit'
*/
creditForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: credit.url(args, options),
    method: 'post',
})

credit.form = creditForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::free
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:161
* @route '/tutoring/checkout/{booking}/free'
*/
export const free = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: free.url(args, options),
    method: 'post',
})

free.definition = {
    methods: ["post"],
    url: '/tutoring/checkout/{booking}/free',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::free
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:161
* @route '/tutoring/checkout/{booking}/free'
*/
free.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return free.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::free
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:161
* @route '/tutoring/checkout/{booking}/free'
*/
free.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: free.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::free
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:161
* @route '/tutoring/checkout/{booking}/free'
*/
const freeForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: free.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::free
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:161
* @route '/tutoring/checkout/{booking}/free'
*/
freeForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: free.url(args, options),
    method: 'post',
})

free.form = freeForm

const checkout = {
    show: Object.assign(show, show),
    credit: Object.assign(credit, credit),
    free: Object.assign(free, free),
}

export default checkout