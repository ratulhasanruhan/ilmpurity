import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::index
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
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

const DashboardController = { index }

export default DashboardController