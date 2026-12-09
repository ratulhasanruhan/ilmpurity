import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'

const fill = (path: string, session: string | number) =>
    path.replace('{session}', String(session)).replace(/\/+$/, '')

/**
* @route '/dashboard/tutoring/tutor/group-sessions'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/tutor/group-sessions',
} satisfies RouteDefinition<["get","head"]>

index.url = (options?: RouteQueryOptions) => index.definition.url + queryParams(options)
index.get = index
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/tutor/group-sessions',
} satisfies RouteDefinition<["post"]>

store.url = (options?: RouteQueryOptions) => store.definition.url + queryParams(options)
store.post = store

const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})
storeForm.post = storeForm
store.form = storeForm

/**
* @route '/dashboard/tutoring/tutor/group-sessions/{session}'
*/
export const update = (session: string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(session, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/dashboard/tutoring/tutor/group-sessions/{session}',
} satisfies RouteDefinition<["put"]>

update.url = (session: string | number, options?: RouteQueryOptions) =>
    fill(update.definition.url, session) + queryParams(options)
update.put = update

const updateForm = (session: string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(session, options),
    method: 'post',
})
updateForm.put = (session: string | number, options?: RouteQueryOptions): RouteFormDefinition<'put'> => ({
    action: update.url(session, options),
    method: 'put',
})
update.form = updateForm

/**
* @route '/dashboard/tutoring/tutor/group-sessions/{session}/cancel'
*/
export const cancel = (session: string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(session, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/tutor/group-sessions/{session}/cancel',
} satisfies RouteDefinition<["post"]>

cancel.url = (session: string | number, options?: RouteQueryOptions) =>
    fill(cancel.definition.url, session) + queryParams(options)
cancel.post = cancel

const groupSessions = { index, store, update, cancel }

export default groupSessions
