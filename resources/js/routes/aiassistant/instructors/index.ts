import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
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

const instructors = {
    restrict: Object.assign(restrict, restrict),
}

export default instructors