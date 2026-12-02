import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard/store/orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::index
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:38
* @route '/dashboard/store/orders'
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
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
export const show = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/dashboard/store/orders/{order}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
show.url = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { order: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            order: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        order: typeof args.order === 'object'
        ? args.order.id
        : args.order,
    }

    return show.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
show.get = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
show.head = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
const showForm = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
showForm.get = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::show
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:61
* @route '/dashboard/store/orders/{order}'
*/
showForm.head = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::status
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:79
* @route '/dashboard/store/orders/{order}/status'
*/
export const status = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: status.url(args, options),
    method: 'put',
})

status.definition = {
    methods: ["put"],
    url: '/dashboard/store/orders/{order}/status',
} satisfies RouteDefinition<["put"]>

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::status
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:79
* @route '/dashboard/store/orders/{order}/status'
*/
status.url = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { order: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            order: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        order: typeof args.order === 'object'
        ? args.order.id
        : args.order,
    }

    return status.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::status
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:79
* @route '/dashboard/store/orders/{order}/status'
*/
status.put = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: status.url(args, options),
    method: 'put',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::status
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:79
* @route '/dashboard/store/orders/{order}/status'
*/
const statusForm = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: status.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::status
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:79
* @route '/dashboard/store/orders/{order}/status'
*/
statusForm.put = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: status.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

status.form = statusForm

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
export const sales = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sales.url(options),
    method: 'get',
})

sales.definition = {
    methods: ["get","head"],
    url: '/dashboard/store/products/product/sales',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
sales.url = (options?: RouteQueryOptions) => {
    return sales.definition.url + queryParams(options)
}

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
sales.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sales.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
sales.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sales.url(options),
    method: 'head',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
const salesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sales.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
salesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sales.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::sales
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:56
* @route '/dashboard/store/products/product/sales'
*/
salesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: sales.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

sales.form = salesForm

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::store
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:26
* @route '/products/product/orders'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/products/product/orders',
} satisfies RouteDefinition<["post"]>

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::store
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:26
* @route '/products/product/orders'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::store
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:26
* @route '/products/product/orders'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::store
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:26
* @route '/products/product/orders'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::store
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:26
* @route '/products/product/orders'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
export const purchases = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: purchases.url(options),
    method: 'get',
})

purchases.definition = {
    methods: ["get","head"],
    url: '/products/product/purchases',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
purchases.url = (options?: RouteQueryOptions) => {
    return purchases.definition.url + queryParams(options)
}

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
purchases.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: purchases.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
purchases.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: purchases.url(options),
    method: 'head',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
const purchasesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: purchases.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
purchasesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: purchases.url(options),
    method: 'get',
})

/**
* @see \Modules\Store\Http\Controllers\ProductOrderController::purchases
* @see Modules/Store/app/Http/Controllers/ProductOrderController.php:120
* @route '/products/product/purchases'
*/
purchasesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: purchases.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

purchases.form = purchasesForm

const productOrders = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
    status: Object.assign(status, status),
    sales: Object.assign(sales, sales),
    store: Object.assign(store, store),
    purchases: Object.assign(purchases, purchases),
}

export default productOrders