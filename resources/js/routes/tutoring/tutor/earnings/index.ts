import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/tutor/earnings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Tutor\EarningsController::index
* @see Modules/TutorBooking/app/Http/Controllers/Tutor/EarningsController.php:26
* @route '/dashboard/tutoring/tutor/earnings'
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

const earnings = {
    index: Object.assign(index, index),
}

export default earnings