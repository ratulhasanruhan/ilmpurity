import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
*/
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
*/
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
*/
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
*/
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
*/
const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
*/
editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::edit
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:21
* @route '/dashboard/tutoring/admin/settings'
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
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:35
* @route '/dashboard/tutoring/admin/settings'
*/
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/admin/settings',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:35
* @route '/dashboard/tutoring/admin/settings'
*/
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:35
* @route '/dashboard/tutoring/admin/settings'
*/
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:35
* @route '/dashboard/tutoring/admin/settings'
*/
const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::update
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:35
* @route '/dashboard/tutoring/admin/settings'
*/
updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::tick
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:42
* @route '/dashboard/tutoring/admin/settings/tick'
*/
export const tick = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tick.url(options),
    method: 'post',
})

tick.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/settings/tick',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::tick
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:42
* @route '/dashboard/tutoring/admin/settings/tick'
*/
tick.url = (options?: RouteQueryOptions) => {
    return tick.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::tick
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:42
* @route '/dashboard/tutoring/admin/settings/tick'
*/
tick.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tick.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::tick
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:42
* @route '/dashboard/tutoring/admin/settings/tick'
*/
const tickForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: tick.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\SettingsController::tick
* @see Modules/TutorBooking/app/Http/Controllers/Admin/SettingsController.php:42
* @route '/dashboard/tutoring/admin/settings/tick'
*/
tickForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: tick.url(options),
    method: 'post',
})

tick.form = tickForm

const settings = {
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    tick: Object.assign(tick, tick),
}

export default settings