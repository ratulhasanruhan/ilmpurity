import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'

const fill = (path: string, session: string | number) =>
    path.replace('{session}', String(session)).replace(/\/+$/, '')

/**
* @route '/dashboard/tutoring/admin/group-sessions'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/tutoring/admin/group-sessions',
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
    url: '/dashboard/tutoring/admin/group-sessions',
} satisfies RouteDefinition<["post"]>

store.url = (options?: RouteQueryOptions) => store.definition.url + queryParams(options)
store.post = store

/**
* @route '/dashboard/tutoring/admin/group-sessions/{session}/cancel'
*/
export const cancel = (session: string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(session, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/dashboard/tutoring/admin/group-sessions/{session}/cancel',
} satisfies RouteDefinition<["post"]>

cancel.url = (session: string | number, options?: RouteQueryOptions) =>
    fill(cancel.definition.url, session) + queryParams(options)
cancel.post = cancel

const groupSessions = { index, store, cancel }

export default groupSessions
