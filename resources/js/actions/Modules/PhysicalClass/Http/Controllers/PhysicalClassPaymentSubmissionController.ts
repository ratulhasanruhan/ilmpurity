import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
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

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::verify
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:55
* @route '/dashboard/physical-classes/payment-submissions/{submission}/verify'
*/
export const verify = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(args, options),
    method: 'post',
})

verify.definition = {
    methods: ["post"],
    url: '/dashboard/physical-classes/payment-submissions/{submission}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::verify
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:55
* @route '/dashboard/physical-classes/payment-submissions/{submission}/verify'
*/
verify.url = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { submission: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { submission: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            submission: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        submission: typeof args.submission === 'object'
        ? args.submission.id
        : args.submission,
    }

    return verify.definition.url
            .replace('{submission}', parsedArgs.submission.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::verify
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:55
* @route '/dashboard/physical-classes/payment-submissions/{submission}/verify'
*/
verify.post = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::verify
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:55
* @route '/dashboard/physical-classes/payment-submissions/{submission}/verify'
*/
const verifyForm = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: verify.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::verify
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:55
* @route '/dashboard/physical-classes/payment-submissions/{submission}/verify'
*/
verifyForm.post = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: verify.url(args, options),
    method: 'post',
})

verify.form = verifyForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::reject
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:70
* @route '/dashboard/physical-classes/payment-submissions/{submission}/reject'
*/
export const reject = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

reject.definition = {
    methods: ["post"],
    url: '/dashboard/physical-classes/payment-submissions/{submission}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::reject
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:70
* @route '/dashboard/physical-classes/payment-submissions/{submission}/reject'
*/
reject.url = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { submission: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { submission: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            submission: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        submission: typeof args.submission === 'object'
        ? args.submission.id
        : args.submission,
    }

    return reject.definition.url
            .replace('{submission}', parsedArgs.submission.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::reject
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:70
* @route '/dashboard/physical-classes/payment-submissions/{submission}/reject'
*/
reject.post = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::reject
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:70
* @route '/dashboard/physical-classes/payment-submissions/{submission}/reject'
*/
const rejectForm = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reject.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassPaymentSubmissionController::reject
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassPaymentSubmissionController.php:70
* @route '/dashboard/physical-classes/payment-submissions/{submission}/reject'
*/
rejectForm.post = (args: { submission: number | { id: number } } | [submission: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reject.url(args, options),
    method: 'post',
})

reject.form = rejectForm

const PhysicalClassPaymentSubmissionController = { store, update, verify, reject }

export default PhysicalClassPaymentSubmissionController