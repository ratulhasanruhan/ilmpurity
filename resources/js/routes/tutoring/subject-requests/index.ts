import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectRequestController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectRequestController.php:12
* @route '/tutoring/subject-requests'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/tutoring/subject-requests',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectRequestController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectRequestController.php:12
* @route '/tutoring/subject-requests'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectRequestController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectRequestController.php:12
* @route '/tutoring/subject-requests'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectRequestController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectRequestController.php:12
* @route '/tutoring/subject-requests'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \Modules\TutorBooking\Http\Controllers\Front\SubjectRequestController::store
* @see Modules/TutorBooking/app/Http/Controllers/Front/SubjectRequestController.php:12
* @route '/tutoring/subject-requests'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

const subjectRequests = {
    store: Object.assign(store, store),
}

export default subjectRequests