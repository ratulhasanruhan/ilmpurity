import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../../wayfinder'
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

const TutorProfileController = { show }

export default TutorProfileController