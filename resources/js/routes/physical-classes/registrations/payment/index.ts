import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:21
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions'
*/
export const store = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/physical-classes/registrations/{registrationNumber}/payment-submissions',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:21
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions'
*/
store.url = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{registrationNumber}', parsedArgs.registrationNumber.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:21
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions'
*/
store.post = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:21
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions'
*/
const storeForm = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:21
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions'
*/
storeForm.post = (args: { registrationNumber: string | number } | [registrationNumber: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:36
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions/{submission}'
*/
export const update = (args: { registrationNumber: string | number, submission: number | { id: number } } | [registrationNumber: string | number, submission: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/physical-classes/registrations/{registrationNumber}/payment-submissions/{submission}',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:36
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions/{submission}'
*/
update.url = (args: { registrationNumber: string | number, submission: number | { id: number } } | [registrationNumber: string | number, submission: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
            registrationNumber: args[0],
            submission: args[1],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        registrationNumber: args.registrationNumber,
        submission: typeof args.submission === 'object'
        ? args.submission.id
        : args.submission,
    }

    return update.definition.url
            .replace('{registrationNumber}', parsedArgs.registrationNumber.toString())
            .replace('{submission}', parsedArgs.submission.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:36
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions/{submission}'
*/
update.post = (args: { registrationNumber: string | number, submission: number | { id: number } } | [registrationNumber: string | number, submission: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:36
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions/{submission}'
*/
const updateForm = (args: { registrationNumber: string | number, submission: number | { id: number } } | [registrationNumber: string | number, submission: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:36
* @route '/physical-classes/registrations/{registrationNumber}/payment-submissions/{submission}'
*/
updateForm.post = (args: { registrationNumber: string | number, submission: number | { id: number } } | [registrationNumber: string | number, submission: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

update.form = updateForm

const payment = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
}

export default payment