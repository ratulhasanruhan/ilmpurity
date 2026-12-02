import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:21
* @route '/tutoring/bookings/{booking}/review'
*/
export const store = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/review',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:21
* @route '/tutoring/bookings/{booking}/review'
*/
store.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:21
* @route '/tutoring/bookings/{booking}/review'
*/
store.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:21
* @route '/tutoring/bookings/{booking}/review'
*/
const storeForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:21
* @route '/tutoring/bookings/{booking}/review'
*/
storeForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::reply
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:40
* @route '/tutoring/reviews/{review}/reply'
*/
export const reply = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reply.url(args, options),
    method: 'post',
})

reply.definition = {
    methods: ["post"],
    url: '/tutoring/reviews/{review}/reply',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::reply
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:40
* @route '/tutoring/reviews/{review}/reply'
*/
reply.url = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return reply.definition.url
            .replace('{review}', parsedArgs.review.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::reply
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:40
* @route '/tutoring/reviews/{review}/reply'
*/
reply.post = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reply.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::reply
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:40
* @route '/tutoring/reviews/{review}/reply'
*/
const replyForm = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reply.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\ReviewController::reply
* @see Modules/TutorBooking/app/Http/Controllers/Front/ReviewController.php:40
* @route '/tutoring/reviews/{review}/reply'
*/
replyForm.post = (args: { review: number | { id: number } } | [review: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reply.url(args, options),
    method: 'post',
})

reply.form = replyForm

const reviews = {
    store: Object.assign(store, store),
    reply: Object.assign(reply, reply),
}

export default reviews