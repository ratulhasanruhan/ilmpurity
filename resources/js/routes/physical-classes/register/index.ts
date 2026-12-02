import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:75
* @route '/physical-classes/details/{slug}/register'
*/
export const store = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/physical-classes/details/{slug}/register',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:75
* @route '/physical-classes/details/{slug}/register'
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
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:75
* @route '/physical-classes/details/{slug}/register'
*/
store.post = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:75
* @route '/physical-classes/details/{slug}/register'
*/
const storeForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:75
* @route '/physical-classes/details/{slug}/register'
*/
storeForm.post = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

const register = {
    store: Object.assign(store, store),
}

export default register