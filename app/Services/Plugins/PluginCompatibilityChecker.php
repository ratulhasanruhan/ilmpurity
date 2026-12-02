<?php

namespace App\Services\Plugins;

use App\Exceptions\PluginInstallException;
use Illuminate\Support\Facades\File;

class PluginCompatibilityChecker
{
    /**
     * Verify a plugin's module.json manifest against the running application.
     *
     * @param  array<string, mixed>  $manifest  Decoded module.json contents.
     *
     * @throws PluginInstallException
     */
    public function assertCompatible(array $manifest, string $moduleName): void
    {
        $contract = $manifest['frontend_contract'] ?? null;

        if (! is_int($contract)) {
            throw new PluginInstallException("The plugin [{$moduleName}] does not declare a frontend contract and cannot be installed.");
        }

        $supportedContract = (int) config('plugins.frontend_contract');

        if ($contract !== $supportedContract) {
            throw new PluginInstallException(
                "The plugin [{$moduleName}] was built for frontend contract {$contract}, but this application supports contract {$supportedContract}. "
                .($contract > $supportedContract
                    ? 'Update the main application first, then install the plugin.'
                    : 'Download the latest version of the plugin that matches your application.'),
            );
        }

        $requiredVersion = $manifest['requires_app'] ?? null;

        if (! is_string($requiredVersion) || $requiredVersion === '') {
            throw new PluginInstallException("The plugin [{$moduleName}] does not declare the application version it requires.");
        }

        $currentVersion = $this->currentAppVersion();

        if (! $this->satisfies($currentVersion, $requiredVersion)) {
            throw new PluginInstallException(
                "The plugin [{$moduleName}] requires application version {$requiredVersion}, but this application is running {$currentVersion}. Update the main application first.",
            );
        }
    }

    public function currentAppVersion(): string
    {
        $versionFile = base_path('version.txt');

        return File::exists($versionFile) ? trim(File::get($versionFile)) : '0.0.0';
    }

    /**
     * Supports a bare version ("5.6.0", treated as minimum) or a ">=", ">", "<=", "<", "==" prefixed constraint.
     */
    private function satisfies(string $current, string $constraint): bool
    {
        if (preg_match('/^(>=|<=|==|>|<)?\s*(\d+\.\d+\.\d+)$/', trim($constraint), $matches) !== 1) {
            return false;
        }

        $operator = $matches[1] !== '' ? $matches[1] : '>=';

        return version_compare($current, $matches[2], $operator);
    }
}
