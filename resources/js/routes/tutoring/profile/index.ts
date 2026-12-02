import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/tutoring/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:32
* @route '/tutoring/profile'
*/
editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::submit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:83
* @route '/tutoring/profile/submit'
*/
export const submit = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(options),
    method: 'post',
})

submit.definition = {
    methods: ["post"],
    url: '/tutoring/profile/submit',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::submit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:83
* @route '/tutoring/profile/submit'
*/
submit.url = (options?: RouteQueryOptions) => {
    return submit.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::submit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:83
* @route '/tutoring/profile/submit'
*/
submit.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::submit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:83
* @route '/tutoring/profile/submit'
*/
const submitForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: submit.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::submit
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:83
* @route '/tutoring/profile/submit'
*/
submitForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: submit.url(options),
    method: 'post',
})

submit.form = submitForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::update
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:66
* @route '/tutoring/profile/{section}'
*/
export const update = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/tutoring/profile/{section}',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::update
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:66
* @route '/tutoring/profile/{section}'
*/
update.url = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { section: args }
    }

    if (Array.isArray(args)) {
        args = {
            section: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        section: args.section,
    }

    return update.definition.url
            .replace('{section}', parsedArgs.section.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::update
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:66
* @route '/tutoring/profile/{section}'
*/
update.put = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::update
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:66
* @route '/tutoring/profile/{section}'
*/
const updateForm = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\ProfileController::update
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/ProfileController.php:66
* @route '/tutoring/profile/{section}'
*/
updateForm.put = (args: { section: string | number } | [section: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

const profile = {
    edit: Object.assign(edit, edit),
    submit: Object.assign(submit, submit),
    update: Object.assign(update, update),
}

export default profile