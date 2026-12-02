import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/ai-assistant/configuration',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::index
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:25
* @route '/dashboard/ai-assistant/configuration'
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

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::store
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:64
* @route '/dashboard/ai-assistant/configuration/{id}'
*/
export const store = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/ai-assistant/configuration/{id}',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::store
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:64
* @route '/dashboard/ai-assistant/configuration/{id}'
*/
store.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return store.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::store
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:64
* @route '/dashboard/ai-assistant/configuration/{id}'
*/
store.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::store
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:64
* @route '/dashboard/ai-assistant/configuration/{id}'
*/
const storeForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::store
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:64
* @route '/dashboard/ai-assistant/configuration/{id}'
*/
storeForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::restrict
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:47
* @route '/dashboard/ai-assistant/instructors/{id}/restrict'
*/
export const restrict = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restrict.url(args, options),
    method: 'post',
})

restrict.definition = {
    methods: ["post"],
    url: '/dashboard/ai-assistant/instructors/{id}/restrict',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::restrict
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:47
* @route '/dashboard/ai-assistant/instructors/{id}/restrict'
*/
restrict.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    if (Array.isArray(args)) {
        args = {
            id: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        id: args.id,
    }

    return restrict.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::restrict
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:47
* @route '/dashboard/ai-assistant/instructors/{id}/restrict'
*/
restrict.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restrict.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::restrict
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:47
* @route '/dashboard/ai-assistant/instructors/{id}/restrict'
*/
const restrictForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restrict.url(args, options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::restrict
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:47
* @route '/dashboard/ai-assistant/instructors/{id}/restrict'
*/
restrictForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: restrict.url(args, options),
    method: 'post',
})

restrict.form = restrictForm

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
export const usage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: usage.url(options),
    method: 'get',
})

usage.definition = {
    methods: ["get","head"],
    url: '/dashboard/ai-assistant/usage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
usage.url = (options?: RouteQueryOptions) => {
    return usage.definition.url + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
usage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: usage.url(options),
    method: 'get',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
usage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: usage.url(options),
    method: 'head',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
const usageForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: usage.url(options),
    method: 'get',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
usageForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: usage.url(options),
    method: 'get',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\AIAssistantController::usage
* @see Modules/AIAssistant/app/Http/Controllers/AIAssistantController.php:71
* @route '/dashboard/ai-assistant/usage'
*/
usageForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: usage.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

usage.form = usageForm

const AIAssistantController = { index, store, restrict, usage }

export default AIAssistantController