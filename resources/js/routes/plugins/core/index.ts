import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\PluginController::toggle
* @see app/Http/Controllers/PluginController.php:62
* @route '/dashboard/settings/plugins/modules/{module}/toggle'
*/
export const toggle = (args: { module: string | number } | [module: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: toggle.url(args, options),
    method: 'put',
})

toggle.definition = {
    methods: ["put"],
    url: '/dashboard/settings/plugins/modules/{module}/toggle',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PluginController::toggle
* @see app/Http/Controllers/PluginController.php:62
* @route '/dashboard/settings/plugins/modules/{module}/toggle'
*/
toggle.url = (args: { module: string | number } | [module: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { module: args }
    }

    if (Array.isArray(args)) {
        args = {
            module: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        module: args.module,
    }

    return toggle.definition.url
            .replace('{module}', parsedArgs.module.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PluginController::toggle
* @see app/Http/Controllers/PluginController.php:62
* @route '/dashboard/settings/plugins/modules/{module}/toggle'
*/
toggle.put = (args: { module: string | number } | [module: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: toggle.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\PluginController::toggle
* @see app/Http/Controllers/PluginController.php:62
* @route '/dashboard/settings/plugins/modules/{module}/toggle'
*/
const toggleForm = (args: { module: string | number } | [module: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggle.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PluginController::toggle
* @see app/Http/Controllers/PluginController.php:62
* @route '/dashboard/settings/plugins/modules/{module}/toggle'
*/
toggleForm.put = (args: { module: string | number } | [module: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: toggle.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

toggle.form = toggleForm

const core = {
    toggle: Object.assign(toggle, toggle),
}

export default core