import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/media-library',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::index
* @see app/Http/Controllers/MediaLibraryController.php:30
* @route '/dashboard/media-library'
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
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
export const picker = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: picker.url(options),
    method: 'get',
})

picker.definition = {
    methods: ["get","head"],
    url: '/dashboard/media-library/picker',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
picker.url = (options?: RouteQueryOptions) => {
    return picker.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
picker.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: picker.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
picker.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: picker.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
const pickerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: picker.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
pickerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: picker.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::picker
* @see app/Http/Controllers/MediaLibraryController.php:57
* @route '/dashboard/media-library/picker'
*/
pickerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: picker.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

picker.form = pickerForm

/**
* @see \App\Http\Controllers\MediaLibraryController::store
* @see app/Http/Controllers/MediaLibraryController.php:70
* @route '/dashboard/media-library'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/media-library',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::store
* @see app/Http/Controllers/MediaLibraryController.php:70
* @route '/dashboard/media-library'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::store
* @see app/Http/Controllers/MediaLibraryController.php:70
* @route '/dashboard/media-library'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::store
* @see app/Http/Controllers/MediaLibraryController.php:70
* @route '/dashboard/media-library'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::store
* @see app/Http/Controllers/MediaLibraryController.php:70
* @route '/dashboard/media-library'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\MediaLibraryController::storeFromUpload
* @see app/Http/Controllers/MediaLibraryController.php:87
* @route '/dashboard/media-library/from-upload'
*/
export const storeFromUpload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeFromUpload.url(options),
    method: 'post',
})

storeFromUpload.definition = {
    methods: ["post"],
    url: '/dashboard/media-library/from-upload',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::storeFromUpload
* @see app/Http/Controllers/MediaLibraryController.php:87
* @route '/dashboard/media-library/from-upload'
*/
storeFromUpload.url = (options?: RouteQueryOptions) => {
    return storeFromUpload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::storeFromUpload
* @see app/Http/Controllers/MediaLibraryController.php:87
* @route '/dashboard/media-library/from-upload'
*/
storeFromUpload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeFromUpload.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::storeFromUpload
* @see app/Http/Controllers/MediaLibraryController.php:87
* @route '/dashboard/media-library/from-upload'
*/
const storeFromUploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeFromUpload.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::storeFromUpload
* @see app/Http/Controllers/MediaLibraryController.php:87
* @route '/dashboard/media-library/from-upload'
*/
storeFromUploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: storeFromUpload.url(options),
    method: 'post',
})

storeFromUpload.form = storeFromUploadForm

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkArchive
* @see app/Http/Controllers/MediaLibraryController.php:115
* @route '/dashboard/media-library/bulk-archive'
*/
export const bulkArchive = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: bulkArchive.url(options),
    method: 'patch',
})

bulkArchive.definition = {
    methods: ["patch"],
    url: '/dashboard/media-library/bulk-archive',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkArchive
* @see app/Http/Controllers/MediaLibraryController.php:115
* @route '/dashboard/media-library/bulk-archive'
*/
bulkArchive.url = (options?: RouteQueryOptions) => {
    return bulkArchive.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkArchive
* @see app/Http/Controllers/MediaLibraryController.php:115
* @route '/dashboard/media-library/bulk-archive'
*/
bulkArchive.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: bulkArchive.url(options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkArchive
* @see app/Http/Controllers/MediaLibraryController.php:115
* @route '/dashboard/media-library/bulk-archive'
*/
const bulkArchiveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkArchive.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkArchive
* @see app/Http/Controllers/MediaLibraryController.php:115
* @route '/dashboard/media-library/bulk-archive'
*/
bulkArchiveForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkArchive.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

bulkArchive.form = bulkArchiveForm

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkRestore
* @see app/Http/Controllers/MediaLibraryController.php:122
* @route '/dashboard/media-library/bulk-restore'
*/
export const bulkRestore = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: bulkRestore.url(options),
    method: 'patch',
})

bulkRestore.definition = {
    methods: ["patch"],
    url: '/dashboard/media-library/bulk-restore',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkRestore
* @see app/Http/Controllers/MediaLibraryController.php:122
* @route '/dashboard/media-library/bulk-restore'
*/
bulkRestore.url = (options?: RouteQueryOptions) => {
    return bulkRestore.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkRestore
* @see app/Http/Controllers/MediaLibraryController.php:122
* @route '/dashboard/media-library/bulk-restore'
*/
bulkRestore.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: bulkRestore.url(options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkRestore
* @see app/Http/Controllers/MediaLibraryController.php:122
* @route '/dashboard/media-library/bulk-restore'
*/
const bulkRestoreForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkRestore.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkRestore
* @see app/Http/Controllers/MediaLibraryController.php:122
* @route '/dashboard/media-library/bulk-restore'
*/
bulkRestoreForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkRestore.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

bulkRestore.form = bulkRestoreForm

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkMove
* @see app/Http/Controllers/MediaLibraryController.php:129
* @route '/dashboard/media-library/bulk-move'
*/
export const bulkMove = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: bulkMove.url(options),
    method: 'patch',
})

bulkMove.definition = {
    methods: ["patch"],
    url: '/dashboard/media-library/bulk-move',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkMove
* @see app/Http/Controllers/MediaLibraryController.php:129
* @route '/dashboard/media-library/bulk-move'
*/
bulkMove.url = (options?: RouteQueryOptions) => {
    return bulkMove.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkMove
* @see app/Http/Controllers/MediaLibraryController.php:129
* @route '/dashboard/media-library/bulk-move'
*/
bulkMove.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: bulkMove.url(options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkMove
* @see app/Http/Controllers/MediaLibraryController.php:129
* @route '/dashboard/media-library/bulk-move'
*/
const bulkMoveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkMove.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkMove
* @see app/Http/Controllers/MediaLibraryController.php:129
* @route '/dashboard/media-library/bulk-move'
*/
bulkMoveForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkMove.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

bulkMove.form = bulkMoveForm

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkDestroy
* @see app/Http/Controllers/MediaLibraryController.php:136
* @route '/dashboard/media-library/bulk-destroy'
*/
export const bulkDestroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: bulkDestroy.url(options),
    method: 'delete',
})

bulkDestroy.definition = {
    methods: ["delete"],
    url: '/dashboard/media-library/bulk-destroy',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkDestroy
* @see app/Http/Controllers/MediaLibraryController.php:136
* @route '/dashboard/media-library/bulk-destroy'
*/
bulkDestroy.url = (options?: RouteQueryOptions) => {
    return bulkDestroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkDestroy
* @see app/Http/Controllers/MediaLibraryController.php:136
* @route '/dashboard/media-library/bulk-destroy'
*/
bulkDestroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: bulkDestroy.url(options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkDestroy
* @see app/Http/Controllers/MediaLibraryController.php:136
* @route '/dashboard/media-library/bulk-destroy'
*/
const bulkDestroyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDestroy.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::bulkDestroy
* @see app/Http/Controllers/MediaLibraryController.php:136
* @route '/dashboard/media-library/bulk-destroy'
*/
bulkDestroyForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: bulkDestroy.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

bulkDestroy.form = bulkDestroyForm

/**
* @see \App\Http\Controllers\MediaLibraryController::destroy
* @see app/Http/Controllers/MediaLibraryController.php:106
* @route '/dashboard/media-library/{mediaItem}'
*/
export const destroy = (args: { mediaItem: number | { id: number } } | [mediaItem: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/media-library/{mediaItem}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\MediaLibraryController::destroy
* @see app/Http/Controllers/MediaLibraryController.php:106
* @route '/dashboard/media-library/{mediaItem}'
*/
destroy.url = (args: { mediaItem: number | { id: number } } | [mediaItem: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { mediaItem: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { mediaItem: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            mediaItem: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        mediaItem: typeof args.mediaItem === 'object'
        ? args.mediaItem.id
        : args.mediaItem,
    }

    return destroy.definition.url
            .replace('{mediaItem}', parsedArgs.mediaItem.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\MediaLibraryController::destroy
* @see app/Http/Controllers/MediaLibraryController.php:106
* @route '/dashboard/media-library/{mediaItem}'
*/
destroy.delete = (args: { mediaItem: number | { id: number } } | [mediaItem: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::destroy
* @see app/Http/Controllers/MediaLibraryController.php:106
* @route '/dashboard/media-library/{mediaItem}'
*/
const destroyForm = (args: { mediaItem: number | { id: number } } | [mediaItem: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\MediaLibraryController::destroy
* @see app/Http/Controllers/MediaLibraryController.php:106
* @route '/dashboard/media-library/{mediaItem}'
*/
destroyForm.delete = (args: { mediaItem: number | { id: number } } | [mediaItem: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const mediaLibrary = {
    index: Object.assign(index, index),
    picker: Object.assign(picker, picker),
    store: Object.assign(store, store),
    storeFromUpload: Object.assign(storeFromUpload, storeFromUpload),
    bulkArchive: Object.assign(bulkArchive, bulkArchive),
    bulkRestore: Object.assign(bulkRestore, bulkRestore),
    bulkMove: Object.assign(bulkMove, bulkMove),
    bulkDestroy: Object.assign(bulkDestroy, bulkDestroy),
    destroy: Object.assign(destroy, destroy),
}

export default mediaLibrary