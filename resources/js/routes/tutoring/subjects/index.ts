import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tutoring/subjects',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::index
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:15
* @route '/tutoring/subjects'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
*/
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/tutoring/subjects/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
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
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
*/
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
*/
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
*/
const showForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
*/
showForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectController::show
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectController.php:42
* @route '/tutoring/subjects/{slug}'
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

const subjects = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
}

export default subjects