import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import payment from './payment'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
export const success = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: success.url(args, options),
    method: 'get',
})

success.definition = {
    methods: ["get","head"],
    url: '/physical-classes/registrations/{registrationNumber}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
success.url = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { registrationNumber: args }
    }

    if (Array.isArray(args)) {
        args = {
            registrationNumber: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        registrationNumber: args.registrationNumber,
    }

    return success.definition.url
            .replace('{registrationNumber}', parsedArgs.registrationNumber.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
success.get = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: success.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
success.head = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: success.url(args, options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
const successForm = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: success.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
successForm.get = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: success.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassFrontController::success
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassFrontController.php:88
* @route '/physical-classes/registrations/{registrationNumber}'
*/
successForm.head = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: success.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

success.form = successForm

const registrations = {
    success: Object.assign(success, success),
    payment: Object.assign(payment, payment),
}

export default registrations