import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/tutors',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:24
* @route '/dashboard/tutoring/admin/tutors'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::approve
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:65
* @route '/dashboard/tutoring/admin/tutors/{profile}/approve'
*/
export const approve = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/tutors/{profile}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::approve
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:65
* @route '/dashboard/tutoring/admin/tutors/{profile}/approve'
*/
approve.url = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { profile: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { profile: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            profile: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        profile: typeof args.profile === 'object'
        ? args.profile.id
        : args.profile,
    }

    return approve.definition.url
            .replace('{profile}', parsedArgs.profile.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::approve
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:65
* @route '/dashboard/tutoring/admin/tutors/{profile}/approve'
*/
approve.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::approve
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:65
* @route '/dashboard/tutoring/admin/tutors/{profile}/approve'
*/
const approveForm = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::approve
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:65
* @route '/dashboard/tutoring/admin/tutors/{profile}/approve'
*/
approveForm.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

approve.form = approveForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:70
* @route '/dashboard/tutoring/admin/tutors/{profile}/reject'
*/
export const reject = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

reject.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/tutors/{profile}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:70
* @route '/dashboard/tutoring/admin/tutors/{profile}/reject'
*/
reject.url = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { profile: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { profile: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            profile: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        profile: typeof args.profile === 'object'
        ? args.profile.id
        : args.profile,
    }

    return reject.definition.url
            .replace('{profile}', parsedArgs.profile.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:70
* @route '/dashboard/tutoring/admin/tutors/{profile}/reject'
*/
reject.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:70
* @route '/dashboard/tutoring/admin/tutors/{profile}/reject'
*/
const rejectForm = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reject.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reject
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:70
* @route '/dashboard/tutoring/admin/tutors/{profile}/reject'
*/
rejectForm.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reject.url(args, options),
    method: 'post',
})

reject.form = rejectForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::suspend
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:75
* @route '/dashboard/tutoring/admin/tutors/{profile}/suspend'
*/
export const suspend = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: suspend.url(args, options),
    method: 'post',
})

suspend.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/tutors/{profile}/suspend',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::suspend
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:75
* @route '/dashboard/tutoring/admin/tutors/{profile}/suspend'
*/
suspend.url = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { profile: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { profile: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            profile: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        profile: typeof args.profile === 'object'
        ? args.profile.id
        : args.profile,
    }

    return suspend.definition.url
            .replace('{profile}', parsedArgs.profile.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::suspend
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:75
* @route '/dashboard/tutoring/admin/tutors/{profile}/suspend'
*/
suspend.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: suspend.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::suspend
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:75
* @route '/dashboard/tutoring/admin/tutors/{profile}/suspend'
*/
const suspendForm = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: suspend.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::suspend
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:75
* @route '/dashboard/tutoring/admin/tutors/{profile}/suspend'
*/
suspendForm.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: suspend.url(args, options),
    method: 'post',
})

suspend.form = suspendForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reinstate
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:80
* @route '/dashboard/tutoring/admin/tutors/{profile}/reinstate'
*/
export const reinstate = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reinstate.url(args, options),
    method: 'post',
})

reinstate.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/tutors/{profile}/reinstate',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reinstate
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:80
* @route '/dashboard/tutoring/admin/tutors/{profile}/reinstate'
*/
reinstate.url = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { profile: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { profile: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            profile: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        profile: typeof args.profile === 'object'
        ? args.profile.id
        : args.profile,
    }

    return reinstate.definition.url
            .replace('{profile}', parsedArgs.profile.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reinstate
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:80
* @route '/dashboard/tutoring/admin/tutors/{profile}/reinstate'
*/
reinstate.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reinstate.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reinstate
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:80
* @route '/dashboard/tutoring/admin/tutors/{profile}/reinstate'
*/
const reinstateForm = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reinstate.url(args, options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::reinstate
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:80
* @route '/dashboard/tutoring/admin/tutors/{profile}/reinstate'
*/
reinstateForm.post = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: reinstate.url(args, options),
    method: 'post',
})

reinstate.form = reinstateForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::feature
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:85
* @route '/dashboard/tutoring/admin/tutors/{profile}/feature'
*/
export const feature = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: feature.url(args, options),
    method: 'put',
})

feature.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/tutors/{profile}/feature',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::feature
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:85
* @route '/dashboard/tutoring/admin/tutors/{profile}/feature'
*/
feature.url = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { profile: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { profile: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            profile: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        profile: typeof args.profile === 'object'
        ? args.profile.id
        : args.profile,
    }

    return feature.definition.url
            .replace('{profile}', parsedArgs.profile.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::feature
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:85
* @route '/dashboard/tutoring/admin/tutors/{profile}/feature'
*/
feature.put = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: feature.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::feature
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:85
* @route '/dashboard/tutoring/admin/tutors/{profile}/feature'
*/
const featureForm = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: feature.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::feature
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:85
* @route '/dashboard/tutoring/admin/tutors/{profile}/feature'
*/
featureForm.put = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: feature.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

feature.form = featureForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::verify
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:92
* @route '/dashboard/tutoring/admin/tutors/{profile}/verify'
*/
export const verify = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: verify.url(args, options),
    method: 'put',
})

verify.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/tutors/{profile}/verify',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::verify
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:92
* @route '/dashboard/tutoring/admin/tutors/{profile}/verify'
*/
verify.url = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { profile: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { profile: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            profile: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        profile: typeof args.profile === 'object'
        ? args.profile.id
        : args.profile,
    }

    return verify.definition.url
            .replace('{profile}', parsedArgs.profile.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::verify
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:92
* @route '/dashboard/tutoring/admin/tutors/{profile}/verify'
*/
verify.put = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: verify.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::verify
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:92
* @route '/dashboard/tutoring/admin/tutors/{profile}/verify'
*/
const verifyForm = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: verify.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\TutorController::verify
* @see Modules/TutorBooking/app/Http/Controllers/Admin/TutorController.php:92
* @route '/dashboard/tutoring/admin/tutors/{profile}/verify'
*/
verifyForm.put = (args: { profile: number | { id: number } } | [profile: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: verify.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

verify.form = verifyForm

const tutors = {
    index: Object.assign(index, index),
    approve: Object.assign(approve, approve),
    reject: Object.assign(reject, reject),
    suspend: Object.assign(suspend, suspend),
    reinstate: Object.assign(reinstate, reinstate),
    feature: Object.assign(feature, feature),
    verify: Object.assign(verify, verify),
}

export default tutors