import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:19
* @route '/dashboard/physical-classes/registrations/{registration}/payments'
*/
export const store = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/physical-classes/registrations/{registration}/payments',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:19
* @route '/dashboard/physical-classes/registrations/{registration}/payments'
*/
store.url = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { registration: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { registration: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            registration: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        registration: typeof args.registration === 'object'
        ? args.registration.id
        : args.registration,
    }

    return store.definition.url
            .replace('{registration}', parsedArgs.registration.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:19
* @route '/dashboard/physical-classes/registrations/{registration}/payments'
*/
store.post = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:19
* @route '/dashboard/physical-classes/registrations/{registration}/payments'
*/
const storeForm = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:19
* @route '/dashboard/physical-classes/registrations/{registration}/payments'
*/
storeForm.post = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:30
* @route '/dashboard/physical-classes/payments/{payment}'
*/
export const destroy = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/physical-classes/payments/{payment}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:30
* @route '/dashboard/physical-classes/payments/{payment}'
*/
destroy.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { payment: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            payment: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        payment: typeof args.payment === 'object'
        ? args.payment.id
        : args.payment,
    }

    return destroy.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:30
* @route '/dashboard/physical-classes/payments/{payment}'
*/
destroy.delete = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:30
* @route '/dashboard/physical-classes/payments/{payment}'
*/
const destroyForm = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentController.php:30
* @route '/dashboard/physical-classes/payments/{payment}'
*/
destroyForm.delete = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const physicalClassPayments = {
    store: Object.assign(store, store),
    destroy: Object.assign(destroy, destroy),
}

export default physicalClassPayments