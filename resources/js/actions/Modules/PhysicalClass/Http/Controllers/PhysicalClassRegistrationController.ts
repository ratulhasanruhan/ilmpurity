import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
export const index = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/physical-classes/{physicalClass}/registrations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
index.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return index.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
index.get = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
index.head = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
const indexForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
indexForm.get = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:23
* @route '/dashboard/physical-classes/{physicalClass}/registrations'
*/
indexForm.head = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
export const show = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/dashboard/physical-classes/registrations/{registration}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
show.url = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{registration}', parsedArgs.registration.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
show.get = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
show.head = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
const showForm = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
showForm.get = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::show
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:35
* @route '/dashboard/physical-classes/registrations/{registration}'
*/
showForm.head = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::updateStatus
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:52
* @route '/dashboard/physical-classes/registrations/{registration}/status'
*/
export const updateStatus = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateStatus.url(args, options),
    method: 'put',
})

updateStatus.definition = {
    methods: ["put"],
    url: '/dashboard/physical-classes/registrations/{registration}/status',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::updateStatus
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:52
* @route '/dashboard/physical-classes/registrations/{registration}/status'
*/
updateStatus.url = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return updateStatus.definition.url
            .replace('{registration}', parsedArgs.registration.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::updateStatus
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:52
* @route '/dashboard/physical-classes/registrations/{registration}/status'
*/
updateStatus.put = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateStatus.url(args, options),
    method: 'put',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::updateStatus
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:52
* @route '/dashboard/physical-classes/registrations/{registration}/status'
*/
const updateStatusForm = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassRegistrationController::updateStatus
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassRegistrationController.php:52
* @route '/dashboard/physical-classes/registrations/{registration}/status'
*/
updateStatusForm.put = (args: { registration: number | { id: number } } | [registration: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: updateStatus.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

updateStatus.form = updateStatusForm

const PhysicalClassRegistrationController = { index, show, updateStatus }

export default PhysicalClassRegistrationController