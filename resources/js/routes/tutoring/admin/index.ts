import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import settings from './settings'
import subjects from './subjects'
import subjectRequests from './subject-requests'
import bookings from './bookings'
import reports from './reports'
import finance from './finance'
import reviews from './reviews'
import tutors from './tutors'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\DashboardController::dashboard
* @see Modules/TutorBooking/app/Http/Controllers/Admin/DashboardController.php:30
* @route '/dashboard/tutoring/admin'
*/
dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dashboard.form = dashboardForm

const admin = {
    settings: Object.assign(settings, settings),
    subjects: Object.assign(subjects, subjects),
    subjectRequests: Object.assign(subjectRequests, subjectRequests),
    dashboard: Object.assign(dashboard, dashboard),
    bookings: Object.assign(bookings, bookings),
    reports: Object.assign(reports, reports),
    finance: Object.assign(finance, finance),
    reviews: Object.assign(reviews, reviews),
    tutors: Object.assign(tutors, tutors),
}

export default admin