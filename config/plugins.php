<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Core modules
    |--------------------------------------------------------------------------
    |
    | Bundled modules that cannot be disabled, deleted, or overwritten via the
    | plugins dashboard.
    |
    */
    'core_modules' => [
        'Store',
        'Installer',
        'Maintenance',
        'Language',
        'Frontend',
        'Course',
        'Blog',
        'Billing',
        'Exam',
        'Certification',
        'TutorBooking',
        'Certificate',
        'PageEditor',
        'PaymentGateways',
        'Updater',
    ],

    /*
    |--------------------------------------------------------------------------
    | Unlisted core modules
    |--------------------------------------------------------------------------
    |
    | Core modules that are always on and never shown on the plugins page,
    | because turning them off would lock administrators out of installation
    | or of the updater, or would remove the public website.
    |
    */
    'unlisted_core_modules' => [
        'Installer',
        'Maintenance',
        'Frontend',
    ],

    /*
    |--------------------------------------------------------------------------
    | Module dependencies
    |--------------------------------------------------------------------------
    |
    | Hard dependencies: a module cannot be enabled while a module it requires
    | is disabled, and a module cannot be disabled while an enabled module
    | requires it. Looser, optional links between modules are handled by
    | runtime fallbacks instead of being listed here.
    |
    */
    'dependencies' => [
        'Course' => ['Billing'],
        'Exam' => ['Billing'],
        'Store' => ['Billing'],
        'TutorBooking' => ['Billing'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Fallback middleware aliases
    |--------------------------------------------------------------------------
    |
    | Middleware aliases that a module registers but that routes in OTHER
    | modules also use. While the owning module is disabled these aliases are
    | bound to a pass-through, so those routes keep working.
    |
    */
    'fallback_middleware' => [
        'Store' => ['product.shipping'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Upload settings
    |--------------------------------------------------------------------------
    */

    'upload' => [
        'max_size_kb' => (int) env('PLUGIN_UPLOAD_MAX_KB', 51200),
        'disk' => 'local',
        'path' => 'plugins/uploads',
    ],

    /*
    |--------------------------------------------------------------------------
    | Plugin package layout
    |--------------------------------------------------------------------------
    |
    | The main application owns ALL JavaScript (pages, SSR bundle, build
    | assets). ZIPs produced by `php artisan make:plugin {Module}` contain
    | only Modules/{Module}/ backend files. Installation extracts that
    | directory over the application root.
    |
    */

    'package' => [
        'module_path' => 'Modules/{module}',

        // Application-root paths that must never ship inside a plugin ZIP.
        // A plugin carrying its own build output would overwrite the
        // application's assets.
        'forbidden_paths' => [
            'public/build',
            'bootstrap/ssr',
        ],

        // Module-relative paths rejected on upload: the frontend lives in the
        // main application, never in the plugin.
        'forbidden_module_paths' => [
            'resources/js',
        ],

        // Paths excluded from the ZIP when packaging, relative to the module.
        'package_excludes' => [
            'resources/js',
            'resources/assets',
            'tests',
            'package.json',
            'vite.config.ts',
            'vite.config.js',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Frontend contract
    |--------------------------------------------------------------------------
    |
    | Integer version of the contract between the application's compiled
    | frontend and plugin backends (Inertia page names and props). Plugins
    | declare "frontend_contract" in module.json and are rejected on mismatch.
    | Bump only on a breaking change to page names or props.
    |
    */

    'frontend_contract' => 1,

    /*
    |--------------------------------------------------------------------------
    | Registry
    |--------------------------------------------------------------------------
    */

    'registry_path' => storage_path('app/plugins/registry.json'),

    /*
    |--------------------------------------------------------------------------
    | Backups
    |--------------------------------------------------------------------------
    */

    'backup_path' => storage_path('app/plugins/backups'),

    /*
    |--------------------------------------------------------------------------
    | Excluded paths when extracting module source from ZIP
    |--------------------------------------------------------------------------
    */

    'extract_excludes' => [
        'node_modules',
        'vendor',
        '.git',
        '.env',
        '.env.example',
    ],

];
