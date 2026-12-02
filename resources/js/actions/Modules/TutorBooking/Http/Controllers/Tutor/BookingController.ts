import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::accept
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:59
* @route '/tutoring/bookings/{booking}/accept'
*/
export const accept = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: accept.url(args, options),
    method: 'post',
})

accept.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/accept',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::accept
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:59
* @route '/tutoring/bookings/{booking}/accept'
*/
accept.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return accept.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::accept
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:59
* @route '/tutoring/bookings/{booking}/accept'
*/
accept.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: accept.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::accept
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:59
* @route '/tutoring/bookings/{booking}/accept'
*/
const acceptForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: accept.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::accept
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:59
* @route '/tutoring/bookings/{booking}/accept'
*/
acceptForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: accept.url(args, options),
    method: 'post',
})

accept.form = acceptForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::decline
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:72
* @route '/tutoring/bookings/{booking}/decline'
*/
export const decline = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: decline.url(args, options),
    method: 'post',
})

decline.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/decline',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::decline
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:72
* @route '/tutoring/bookings/{booking}/decline'
*/
decline.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return decline.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::decline
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:72
* @route '/tutoring/bookings/{booking}/decline'
*/
decline.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: decline.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::decline
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:72
* @route '/tutoring/bookings/{booking}/decline'
*/
const declineForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: decline.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::decline
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:72
* @route '/tutoring/bookings/{booking}/decline'
*/
declineForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: decline.url(args, options),
    method: 'post',
})

decline.form = declineForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::reschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:85
* @route '/tutoring/bookings/{booking}/reschedule'
*/
export const reschedule = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reschedule.url(args, options),
    method: 'post',
})

reschedule.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/reschedule',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::reschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:85
* @route '/tutoring/bookings/{booking}/reschedule'
*/
reschedule.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return reschedule.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::reschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:85
* @route '/tutoring/bookings/{booking}/reschedule'
*/
reschedule.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reschedule.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::reschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:85
* @route '/tutoring/bookings/{booking}/reschedule'
*/
const rescheduleForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reschedule.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::reschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:85
* @route '/tutoring/bookings/{booking}/reschedule'
*/
rescheduleForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reschedule.url(args, options),
    method: 'post',
})

reschedule.form = rescheduleForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respondToReschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
export const respondToReschedule = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: respondToReschedule.url(args, options),
    method: 'post',
})

respondToReschedule.definition = {
    methods: ["post"],
    url: '/tutoring/reschedules/{rescheduleRequest}/respond',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respondToReschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
respondToReschedule.url = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { rescheduleRequest: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { rescheduleRequest: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            rescheduleRequest: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        rescheduleRequest: typeof args.rescheduleRequest === 'object'
        ? args.rescheduleRequest.id
        : args.rescheduleRequest,
    }

    return respondToReschedule.definition.url
            .replace('{rescheduleRequest}', parsedArgs.rescheduleRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respondToReschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
respondToReschedule.post = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: respondToReschedule.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respondToReschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
const respondToRescheduleForm = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: respondToReschedule.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respondToReschedule
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
respondToRescheduleForm.post = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: respondToReschedule.url(args, options),
    method: 'post',
})

respondToReschedule.form = respondToRescheduleForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/tutor/bookings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:32
* @route '/dashboard/tutoring/tutor/bookings'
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

const BookingController = { accept, decline, reschedule, respondToReschedule, index }

export default BookingController