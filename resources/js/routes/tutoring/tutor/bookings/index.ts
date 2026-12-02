import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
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

const bookings = {
    index: Object.assign(index, index),
}

export default bookings