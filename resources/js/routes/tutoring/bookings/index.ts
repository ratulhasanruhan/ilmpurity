import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
export const create = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/tutoring/tutors/{slug}/book',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
create.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return create.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
create.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
create.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
const createForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
createForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::create
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:57
* @route '/tutoring/tutors/{slug}/book'
*/
createForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:99
* @route '/tutoring/tutors/{slug}/book'
*/
export const store = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/tutoring/tutors/{slug}/book',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:99
* @route '/tutoring/tutors/{slug}/book'
*/
store.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }

    if (Array.isArray(args)) {
        args = {
            slug: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        slug: args.slug,
    }

    return store.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:99
* @route '/tutoring/tutors/{slug}/book'
*/
store.post = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:99
* @route '/tutoring/tutors/{slug}/book'
*/
const storeForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:99
* @route '/tutoring/tutors/{slug}/book'
*/
storeForm.post = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tutoring/bookings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:174
* @route '/tutoring/bookings'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
*/
export const show = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/tutoring/bookings/{booking}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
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
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
*/
show.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
*/
show.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
*/
const showForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
*/
showForm.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:204
* @route '/tutoring/bookings/{booking}'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:290
* @route '/tutoring/bookings/{booking}/cancel'
*/
export const cancel = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/tutoring/bookings/{booking}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:290
* @route '/tutoring/bookings/{booking}/cancel'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:290
* @route '/tutoring/bookings/{booking}/cancel'
*/
cancel.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:290
* @route '/tutoring/bookings/{booking}/cancel'
*/
const cancelForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: cancel.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::cancel
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:290
* @route '/tutoring/bookings/{booking}/cancel'
*/
cancelForm.post = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: cancel.url(args, options),
    method: 'post',
})

cancel.form = cancelForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
export const calendar = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calendar.url(args, options),
    method: 'get',
})

calendar.definition = {
    methods: ["get","head"],
    url: '/tutoring/bookings/{booking}/calendar.ics',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
calendar.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return calendar.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
calendar.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calendar.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
calendar.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: calendar.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
const calendarForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: calendar.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
calendarForm.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: calendar.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::calendar
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:307
* @route '/tutoring/bookings/{booking}/calendar.ics'
*/
calendarForm.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: calendar.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

calendar.form = calendarForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
export const join = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: join.url(args, options),
    method: 'get',
})

join.definition = {
    methods: ["get","head"],
    url: '/tutoring/bookings/{booking}/join',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
join.url = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions) => {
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

    return join.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
join.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: join.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
join.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: join.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
const joinForm = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: join.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
joinForm.get = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: join.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\BookingController::join
* @see Modules/TutorBooking/app/Http/Controllers/Front/BookingController.php:279
* @route '/tutoring/bookings/{booking}/join'
*/
joinForm.head = (args: { booking: string | { uuid: string } } | [booking: string | { uuid: string } ] | string | { uuid: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: join.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

join.form = joinForm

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

const bookings = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    index: Object.assign(index, index),
    show: Object.assign(show, show),
    cancel: Object.assign(cancel, cancel),
    calendar: Object.assign(calendar, calendar),
    join: Object.assign(join, join),
    accept: Object.assign(accept, accept),
    decline: Object.assign(decline, decline),
    reschedule: Object.assign(reschedule, reschedule),
}

export default bookings