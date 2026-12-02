import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tutoring/tutors',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorDirectoryController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorDirectoryController.php:19
* @route '/tutoring/tutors'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/tutoring/tutors/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
show.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
const showForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
showForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\TutorProfileController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/TutorProfileController.php:19
* @route '/tutoring/tutors/{slug}'
*/
showForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
export const slots = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: slots.url(args, options),
    method: 'get',
})

slots.definition = {
    methods: ["get","head"],
    url: '/tutoring/tutors/{slug}/slots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
slots.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return slots.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
slots.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: slots.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
slots.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: slots.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
const slotsForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: slots.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
slotsForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: slots.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::slots
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
slotsForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: slots.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

slots.form = slotsForm

const tutors = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
    slots: Object.assign(slots, slots),
}

export default tutors