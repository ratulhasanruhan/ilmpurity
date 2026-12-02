import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tutoring/favourites',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:16
* @route '/tutoring/favourites'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::toggle
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:30
* @route '/tutoring/tutors/{slug}/favourite'
*/
export const toggle = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggle.url(args, options),
    method: 'post',
})

toggle.definition = {
    methods: ["post"],
    url: '/tutoring/tutors/{slug}/favourite',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::toggle
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:30
* @route '/tutoring/tutors/{slug}/favourite'
*/
toggle.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return toggle.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::toggle
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:30
* @route '/tutoring/tutors/{slug}/favourite'
*/
toggle.post = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggle.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::toggle
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:30
* @route '/tutoring/tutors/{slug}/favourite'
*/
const toggleForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggle.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\FavouriteController::toggle
* @see Modules/TutorBooking/app/Http/Controllers/Front/FavouriteController.php:30
* @route '/tutoring/tutors/{slug}/favourite'
*/
toggleForm.post = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggle.url(args, options),
    method: 'post',
})

toggle.form = toggleForm

const favourites = {
    index: Object.assign(index, index),
    toggle: Object.assign(toggle, toggle),
}

export default favourites