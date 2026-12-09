import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'

const fill = (path: string, session: string | number) =>
    path.replace('{session}', String(session)).replace(/\/+$/, '')

/**
* @route '/tutoring/group-sessions'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/tutoring/group-sessions',
} satisfies RouteDefinition<["get","head"]>

index.url = (options?: RouteQueryOptions) => index.definition.url + queryParams(options)

index.get = index
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @route '/tutoring/group-sessions/{session}'
*/
export const show = (session: string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(session, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/tutoring/group-sessions/{session}',
} satisfies RouteDefinition<["get","head"]>

show.url = (session: string | number, options?: RouteQueryOptions) =>
    fill(show.definition.url, session) + queryParams(options)

show.get = show
show.head = (session: string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(session, options),
    method: 'head',
})

/**
* @route '/tutoring/group-sessions/{session}/book'
*/
export const book = (session: string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: book.url(session, options),
    method: 'post',
})

book.definition = {
    methods: ["post"],
    url: '/tutoring/group-sessions/{session}/book',
} satisfies RouteDefinition<["post"]>

book.url = (session: string | number, options?: RouteQueryOptions) =>
    fill(book.definition.url, session) + queryParams(options)

book.post = book

const bookForm = (session: string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: book.url(session, options),
    method: 'post',
})
bookForm.post = bookForm
book.form = bookForm

const groupSessions = { index, show, book }

export default groupSessions
