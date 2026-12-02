import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import register702019 from './register'
import registrations from './registrations'
import manage from './manage'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/physical-classes/all',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:28
* @route '/physical-classes/all'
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
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
*/
export const show = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/physical-classes/details/{slug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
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
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
*/
show.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
*/
show.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
*/
const showForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
*/
showForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:43
* @route '/physical-classes/details/{slug}'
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
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
export const register = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(args, options),
    method: 'get',
})

register.definition = {
    methods: ["get","head"],
    url: '/physical-classes/details/{slug}/register',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
register.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return register.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
register.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: register.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
register.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: register.url(args, options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
const registerForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
registerForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::register
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:53
* @route '/physical-classes/details/{slug}/register'
*/
registerForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: register.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

register.form = registerForm

const physicalClasses = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
    register: Object.assign(register, register702019),
    registrations: Object.assign(registrations, registrations),
    manage: Object.assign(manage, manage),
}

export default physicalClasses