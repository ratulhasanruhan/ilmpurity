import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
export const index = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tutoring/tutors/{slug}/slots',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
index.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return index.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
index.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
index.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
const indexForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
indexForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SlotController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SlotController.php:20
* @route '/tutoring/tutors/{slug}/slots'
*/
indexForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

const SlotController = { index }

export default SlotController