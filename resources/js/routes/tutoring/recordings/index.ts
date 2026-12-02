import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::consent
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:17
* @route '/tutoring/bookings/{booking}/recording-consent'
*/
export const consent = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: consent.url(args, options),
    method: 'post',
})

consent.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/recording-consent',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::consent
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:17
* @route '/tutoring/bookings/{booking}/recording-consent'
*/
consent.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return consent.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::consent
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:17
* @route '/tutoring/bookings/{booking}/recording-consent'
*/
consent.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: consent.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::consent
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:17
* @route '/tutoring/bookings/{booking}/recording-consent'
*/
const consentForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: consent.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::consent
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:17
* @route '/tutoring/bookings/{booking}/recording-consent'
*/
consentForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: consent.url(args, options),
    method: 'post',
})

consent.form = consentForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:32
* @route '/tutoring/bookings/{booking}/recordings'
*/
export const store = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/recordings',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:32
* @route '/tutoring/bookings/{booking}/recordings'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:32
* @route '/tutoring/bookings/{booking}/recordings'
*/
store.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:32
* @route '/tutoring/bookings/{booking}/recordings'
*/
const storeForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:32
* @route '/tutoring/bookings/{booking}/recordings'
*/
storeForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:47
* @route '/tutoring/recordings/{recording}'
*/
export const destroy = (args: { recording: string | number | { id: string | number } } | [recording: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/tutoring/recordings/{recording}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:47
* @route '/tutoring/recordings/{recording}'
*/
destroy.url = (args: { recording: string | number | { id: string | number } } | [recording: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { recording: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { recording: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            recording: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        recording: typeof args.recording === 'object'
        ? args.recording.id
        : args.recording,
    }

    return destroy.definition.url
            .replace('{recording}', parsedArgs.recording.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:47
* @route '/tutoring/recordings/{recording}'
*/
destroy.delete = (args: { recording: string | number | { id: string | number } } | [recording: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:47
* @route '/tutoring/recordings/{recording}'
*/
const destroyForm = (args: { recording: string | number | { id: string | number } } | [recording: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\RecordingController::destroy
* @see Modules/TutorBooking/app/Http/Controllers/Front/RecordingController.php:47
* @route '/tutoring/recordings/{recording}'
*/
destroyForm.delete = (args: { recording: string | number | { id: string | number } } | [recording: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const recordings = {
    consent: Object.assign(consent, consent),
    store: Object.assign(store, store),
    destroy: Object.assign(destroy, destroy),
}

export default recordings