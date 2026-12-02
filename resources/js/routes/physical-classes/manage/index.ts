import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/physical-classes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::index
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:28
* @route '/dashboard/physical-classes'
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
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/dashboard/physical-classes/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::create
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:40
* @route '/dashboard/physical-classes/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:48
* @route '/dashboard/physical-classes'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/dashboard/physical-classes',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:48
* @route '/dashboard/physical-classes'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:48
* @route '/dashboard/physical-classes'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:48
* @route '/dashboard/physical-classes'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::store
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:48
* @route '/dashboard/physical-classes'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
export const edit = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/dashboard/physical-classes/{physicalClass}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
edit.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return edit.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
edit.get = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
edit.head = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
const editForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
editForm.get = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::edit
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:56
* @route '/dashboard/physical-classes/{physicalClass}/edit'
*/
editForm.head = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:64
* @route '/dashboard/physical-classes/{physicalClass}'
*/
export const update = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/dashboard/physical-classes/{physicalClass}',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:64
* @route '/dashboard/physical-classes/{physicalClass}'
*/
update.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return update.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:64
* @route '/dashboard/physical-classes/{physicalClass}'
*/
update.post = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:64
* @route '/dashboard/physical-classes/{physicalClass}'
*/
const updateForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::update
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:64
* @route '/dashboard/physical-classes/{physicalClass}'
*/
updateForm.post = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
})

update.form = updateForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::publish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:72
* @route '/dashboard/physical-classes/{physicalClass}/publish'
*/
export const publish = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: publish.url(args, options),
    method: 'put',
})

publish.definition = {
    methods: ["put"],
    url: '/dashboard/physical-classes/{physicalClass}/publish',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::publish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:72
* @route '/dashboard/physical-classes/{physicalClass}/publish'
*/
publish.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return publish.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::publish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:72
* @route '/dashboard/physical-classes/{physicalClass}/publish'
*/
publish.put = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: publish.url(args, options),
    method: 'put',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::publish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:72
* @route '/dashboard/physical-classes/{physicalClass}/publish'
*/
const publishForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: publish.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::publish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:72
* @route '/dashboard/physical-classes/{physicalClass}/publish'
*/
publishForm.put = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: publish.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

publish.form = publishForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::unpublish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:79
* @route '/dashboard/physical-classes/{physicalClass}/unpublish'
*/
export const unpublish = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: unpublish.url(args, options),
    method: 'put',
})

unpublish.definition = {
    methods: ["put"],
    url: '/dashboard/physical-classes/{physicalClass}/unpublish',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::unpublish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:79
* @route '/dashboard/physical-classes/{physicalClass}/unpublish'
*/
unpublish.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return unpublish.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::unpublish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:79
* @route '/dashboard/physical-classes/{physicalClass}/unpublish'
*/
unpublish.put = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: unpublish.url(args, options),
    method: 'put',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::unpublish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:79
* @route '/dashboard/physical-classes/{physicalClass}/unpublish'
*/
const unpublishForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: unpublish.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::unpublish
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:79
* @route '/dashboard/physical-classes/{physicalClass}/unpublish'
*/
unpublishForm.put = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: unpublish.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

unpublish.form = unpublishForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::registration
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:89
* @route '/dashboard/physical-classes/{physicalClass}/registration'
*/
export const registration = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: registration.url(args, options),
    method: 'put',
})

registration.definition = {
    methods: ["put"],
    url: '/dashboard/physical-classes/{physicalClass}/registration',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::registration
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:89
* @route '/dashboard/physical-classes/{physicalClass}/registration'
*/
registration.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return registration.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::registration
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:89
* @route '/dashboard/physical-classes/{physicalClass}/registration'
*/
registration.put = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: registration.url(args, options),
    method: 'put',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::registration
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:89
* @route '/dashboard/physical-classes/{physicalClass}/registration'
*/
const registrationForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: registration.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::registration
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:89
* @route '/dashboard/physical-classes/{physicalClass}/registration'
*/
registrationForm.put = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: registration.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

registration.form = registrationForm

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:102
* @route '/dashboard/physical-classes/{physicalClass}'
*/
export const destroy = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/physical-classes/{physicalClass}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:102
* @route '/dashboard/physical-classes/{physicalClass}'
*/
destroy.url = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { physicalClass: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { physicalClass: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            physicalClass: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        physicalClass: typeof args.physicalClass === 'object'
        ? args.physicalClass.id
        : args.physicalClass,
    }

    return destroy.definition.url
            .replace('{physicalClass}', parsedArgs.physicalClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:102
* @route '/dashboard/physical-classes/{physicalClass}'
*/
destroy.delete = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:102
* @route '/dashboard/physical-classes/{physicalClass}'
*/
const destroyForm = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\PhysicalClass\Http\Controllers\PhysicalClassController::destroy
* @see Modules/PhysicalClass/app/Http/Controllers/PhysicalClassController.php:102
* @route '/dashboard/physical-classes/{physicalClass}'
*/
destroyForm.delete = (args: { physicalClass: number | { id: number } } | [physicalClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const manage = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    publish: Object.assign(publish, publish),
    unpublish: Object.assign(unpublish, unpublish),
    registration: Object.assign(registration, registration),
    destroy: Object.assign(destroy, destroy),
}

export default manage