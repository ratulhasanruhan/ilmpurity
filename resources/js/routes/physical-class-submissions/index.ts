import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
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

const physicalClassSubmissions = {
    verify: Object.assign(verify, verify),
    reject: Object.assign(reject, reject),
}

export default physicalClassSubmissions