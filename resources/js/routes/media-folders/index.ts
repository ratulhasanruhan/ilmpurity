import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\MediaFolderController::store
* @see app/Http/Controllers/MediaFolderController.php:19
* @route '/dashboard/media-folders'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/media-folders',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\MediaFolderController::store
* @see app/Http/Controllers/MediaFolderController.php:19
* @route '/dashboard/media-folders'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaFolderController::store
* @see app/Http/Controllers/MediaFolderController.php:19
* @route '/dashboard/media-folders'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaFolderController::store
* @see app/Http/Controllers/MediaFolderController.php:19
* @route '/dashboard/media-folders'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaFolderController::store
* @see app/Http/Controllers/MediaFolderController.php:19
* @route '/dashboard/media-folders'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\MediaFolderController::update
* @see app/Http/Controllers/MediaFolderController.php:29
* @route '/dashboard/media-folders/{mediaFolder}'
*/
export const update = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/dashboard/media-folders/{mediaFolder}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\MediaFolderController::update
* @see app/Http/Controllers/MediaFolderController.php:29
* @route '/dashboard/media-folders/{mediaFolder}'
*/
update.url = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { mediaFolder: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { mediaFolder: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            mediaFolder: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        mediaFolder: typeof args.mediaFolder === 'object'
        ? args.mediaFolder.id
        : args.mediaFolder,
    }

    return update.definition.url
            .replace('{mediaFolder}', parsedArgs.mediaFolder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaFolderController::update
* @see app/Http/Controllers/MediaFolderController.php:29
* @route '/dashboard/media-folders/{mediaFolder}'
*/
update.patch = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\MediaFolderController::update
* @see app/Http/Controllers/MediaFolderController.php:29
* @route '/dashboard/media-folders/{mediaFolder}'
*/
const updateForm = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaFolderController::update
* @see app/Http/Controllers/MediaFolderController.php:29
* @route '/dashboard/media-folders/{mediaFolder}'
*/
updateForm.patch = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\MediaFolderController::destroy
* @see app/Http/Controllers/MediaFolderController.php:39
* @route '/dashboard/media-folders/{mediaFolder}'
*/
export const destroy = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/media-folders/{mediaFolder}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\MediaFolderController::destroy
* @see app/Http/Controllers/MediaFolderController.php:39
* @route '/dashboard/media-folders/{mediaFolder}'
*/
destroy.url = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { mediaFolder: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { mediaFolder: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            mediaFolder: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        mediaFolder: typeof args.mediaFolder === 'object'
        ? args.mediaFolder.id
        : args.mediaFolder,
    }

    return destroy.definition.url
            .replace('{mediaFolder}', parsedArgs.mediaFolder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaFolderController::destroy
* @see app/Http/Controllers/MediaFolderController.php:39
* @route '/dashboard/media-folders/{mediaFolder}'
*/
destroy.delete = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\MediaFolderController::destroy
* @see app/Http/Controllers/MediaFolderController.php:39
* @route '/dashboard/media-folders/{mediaFolder}'
*/
const destroyForm = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaFolderController::destroy
* @see app/Http/Controllers/MediaFolderController.php:39
* @route '/dashboard/media-folders/{mediaFolder}'
*/
destroyForm.delete = (args: { mediaFolder: number | { id: number } } | [mediaFolder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const mediaFolders = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default mediaFolders