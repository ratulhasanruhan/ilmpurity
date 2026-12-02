import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
export const bookings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bookings.url(options),
    method: 'get',
})

bookings.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/reports/bookings.csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
bookings.url = (options?: RouteQueryOptions) => {
    return bookings.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
bookings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: bookings.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
bookings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: bookings.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
const bookingsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bookings.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
bookingsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bookings.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::bookings
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:17
* @route '/dashboard/tutoring/admin/reports/bookings.csv'
*/
bookingsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: bookings.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

bookings.form = bookingsForm

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
export const ledger = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ledger.url(options),
    method: 'get',
})

ledger.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/reports/ledger.csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
ledger.url = (options?: RouteQueryOptions) => {
    return ledger.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
ledger.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ledger.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
ledger.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ledger.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
const ledgerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ledger.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
ledgerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ledger.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Admin\ReportController::ledger
* @see Modules/TutorBooking/app/Http/Controllers/Admin/ReportController.php:36
* @route '/dashboard/tutoring/admin/reports/ledger.csv'
*/
ledgerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: ledger.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

ledger.form = ledgerForm

const reports = {
    bookings: Object.assign(bookings, bookings),
    ledger: Object.assign(ledger, ledger),
}

export default reports