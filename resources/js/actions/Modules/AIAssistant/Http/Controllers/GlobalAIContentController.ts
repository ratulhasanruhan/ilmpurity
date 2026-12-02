import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \Modules\AIAssistant\Http\Controllers\GlobalAIContentController::generate
* @see Modules/AIAssistant/app/Http/Controllers/GlobalAIContentController.php:28
* @route '/dashboard/ai-assistant/generate-content'
*/
export const generate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

generate.definition = {
    methods: ["post"],
    url: '/dashboard/ai-assistant/generate-content',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\AIAssistant\Http\Controllers\GlobalAIContentController::generate
* @see Modules/AIAssistant/app/Http/Controllers/GlobalAIContentController.php:28
* @route '/dashboard/ai-assistant/generate-content'
*/
generate.url = (options?: RouteQueryOptions) => {
    return generate.definition.url + queryParams(options)
}

/**
* @see \Modules\AIAssistant\Http\Controllers\GlobalAIContentController::generate
* @see Modules/AIAssistant/app/Http/Controllers/GlobalAIContentController.php:28
* @route '/dashboard/ai-assistant/generate-content'
*/
generate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generate.url(options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\GlobalAIContentController::generate
* @see Modules/AIAssistant/app/Http/Controllers/GlobalAIContentController.php:28
* @route '/dashboard/ai-assistant/generate-content'
*/
const generateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

/**
* @see \Modules\AIAssistant\Http\Controllers\GlobalAIContentController::generate
* @see Modules/AIAssistant/app/Http/Controllers/GlobalAIContentController.php:28
* @route '/dashboard/ai-assistant/generate-content'
*/
generateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: generate.url(options),
    method: 'post',
})

generate.form = generateForm

const GlobalAIContentController = { generate }

export default GlobalAIContentController