<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

/**
 * Stops a frontend build that would leave a module's pages out of the bundle.
 *
 * The application owns every page of every module and plugin: they are
 * compiled into one build, and Wayfinder generates route helpers only for
 * enabled modules. A build made while a module is disabled, or without a paid
 * plugin's React source, ships a dashboard whose menu imports routes and pages
 * that do not exist, which shows up as a blank page after the plugin is
 * installed. This check runs before `npm run build` and `npm run build:ssr`.
 */
class CheckPluginBuildCommand extends Command
{
    protected $signature = 'plugins:check-build {--allow-disabled : Skip the check (for local experiments only, never for a release)}';

    protected $description = 'Verify every module is enabled and every official plugin has its frontend source before building assets';

    public function handle(): int
    {
        if ($this->option('allow-disabled') || env('SKIP_PLUGIN_BUILD_GUARD')) {
            $this->warn('Plugin build guard skipped. Do not ship this build to customers.');

            return self::SUCCESS;
        }

        $problems = [...$this->disabledModules(), ...$this->pluginsWithoutFrontendSource()];

        if ($problems === []) {
            $this->info('All modules are enabled and every official plugin has its frontend source.');

            return self::SUCCESS;
        }

        $this->error('The frontend build would be incomplete:');

        foreach ($problems as $problem) {
            $this->line("  - {$problem}");
        }

        $this->newLine();
        $this->line('Enable the module(s) in modules_statuses.json (or Settings -> Plugins) and build again.');
        $this->line('For a throwaway local build only, run with --allow-disabled or SKIP_PLUGIN_BUILD_GUARD=1.');

        return self::FAILURE;
    }

    /**
     * @return array<int, string>
     */
    private function disabledModules(): array
    {
        $statusesFile = config('modules.activators.file.statuses-file');
        $statuses = File::exists($statusesFile) ? (json_decode(File::get($statusesFile), true) ?: []) : [];
        $problems = [];

        foreach ($this->moduleNames() as $name) {
            if (($statuses[$name] ?? false) !== true) {
                $problems[] = "Module [{$name}] is disabled. Wayfinder would skip its routes and the menu would break.";
            }
        }

        return $problems;
    }

    /**
     * @return array<int, string>
     */
    private function pluginsWithoutFrontendSource(): array
    {
        $registry = $this->modulesPath().'/official-plugins.json';
        $plugins = File::exists($registry) ? (json_decode(File::get($registry), true)['plugins'] ?? []) : [];
        $problems = [];

        foreach ($plugins as $name) {
            if (File::isDirectory($this->modulesPath()."/{$name}") && ! File::isDirectory($this->modulesPath()."/{$name}/resources/js")) {
                $problems[] = "Plugin [{$name}] has no resources/js. Its pages would be missing from the build.";
            }
        }

        return $problems;
    }

    /**
     * @return array<int, string>
     */
    private function moduleNames(): array
    {
        return collect(File::directories($this->modulesPath()))
            ->filter(fn (string $directory) => File::exists("{$directory}/module.json"))
            ->map(fn (string $directory) => basename($directory))
            ->values()
            ->all();
    }

    private function modulesPath(): string
    {
        return rtrim(config('modules.paths.modules', base_path('Modules')), '/');
    }
}
