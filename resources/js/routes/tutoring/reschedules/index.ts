import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respond
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
export const respond = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: respond.url(args, options),
    method: 'post',
})

respond.definition = {
    methods: ["post"],
    url: '/tutoring/reschedules/{rescheduleRequest}/respond',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respond
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
respond.url = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return respond.definition.url
            .replace('{rescheduleRequest}', parsedArgs.rescheduleRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respond
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
respond.post = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: respond.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respond
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
const respondForm = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: respond.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\BookingController::respond
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/BookingController.php:103
* @route '/tutoring/reschedules/{rescheduleRequest}/respond'
*/
respondForm.post = (args: { rescheduleRequest: number | { id: number } } | [rescheduleRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: respond.url(args, options),
    method: 'post',
})

respond.form = respondForm

const reschedules = {
    respond: Object.assign(respond, respond),
}

export default reschedules