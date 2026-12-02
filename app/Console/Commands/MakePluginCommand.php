<?php

namespace App\Console\Commands;

use App\Exceptions\PluginInstallException;
use App\Services\Plugins\PluginCompatibilityChecker;
use App\Services\Plugins\PluginPackagePaths;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use ZipArchive;

class MakePluginCommand extends Command
{
    protected $signature = 'make:plugin {module : The module name (e.g. AIAssistant)} {--output= : Output ZIP path}';

    protected $description = 'Package a backend-only module ZIP for plugin upload (frontend ships with the main application)';

    public function __construct(
        private PluginPackagePaths $paths,
    ) {
        parent::__construct();
    }

    public function handle(): int
    {
        $moduleName = $this->argument('module');
        $modulePath = $this->paths->moduleDirectory($moduleName);

        if (! File::isDirectory($modulePath)) {
            $this->error("Module [{$moduleName}] was not found at {$modulePath}.");

            return self::FAILURE;
        }

        try {
            $this->assertManifestDeclaresContract($modulePath, $moduleName);
        } catch (PluginInstallException $exception) {
            $this->error($exception->getMessage());

            return self::FAILURE;
        }

        $outputPath = $this->option('output')
            ?? storage_path('app/plugins/packages/'.$moduleName.'.zip');

        File::ensureDirectoryExists(dirname($outputPath));

        if (File::exists($outputPath)) {
            File::delete($outputPath);
        }

        $stagingPath = storage_path('app/plugins/staging/'.Str::uuid());

        try {
            $this->ensureSetupFlagExists($modulePath, $moduleName);
            $this->copyDirectoryToStaging($modulePath, $stagingPath.'/'.$this->paths->modulePathInApp($moduleName));

            $zip = new ZipArchive;

            if ($zip->open($outputPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
                throw new PluginInstallException('Unable to create the plugin ZIP file.');
            }

            $this->addDirectoryToZip($zip, $stagingPath, '');
            $zip->close();

            $this->info("Plugin package created: {$outputPath}");
            $this->line('Included: Modules/'.$moduleName.' (backend only; frontend ships with the main application)');

            return self::SUCCESS;
        } catch (PluginInstallException $exception) {
            $this->error($exception->getMessage());

            return self::FAILURE;
        } finally {
            File::deleteDirectory($stagingPath);
        }
    }

    private function ensureSetupFlagExists(string $modulePath, string $moduleName): void
    {
        $flagPath = $modulePath.'/'.Str::lower($moduleName);

        if (! File::exists($flagPath)) {
            File::put($flagPath, '');
            $this->line('Created setup flag: '.Str::lower($moduleName));
        }
    }

    /**
     * @throws PluginInstallException
     */
    private function assertManifestDeclaresContract(string $modulePath, string $moduleName): void
    {
        $manifest = json_decode((string) File::get($modulePath.'/module.json'), true);

        if (! is_array($manifest)) {
            throw new PluginInstallException("Module [{$moduleName}] has an invalid module.json.");
        }

        app(PluginCompatibilityChecker::class)->assertCompatible($manifest, $moduleName);
    }

    private function copyDirectoryToStaging(string $source, string $destination): void
    {
        File::copyDirectory($source, $destination);

        $excludes = array_merge(
            config('plugins.extract_excludes', []),
            config('plugins.package.package_excludes', []),
        );

        foreach ($excludes as $excluded) {
            $excludedPath = $destination.DIRECTORY_SEPARATOR.$excluded;

            if (File::isDirectory($excludedPath)) {
                File::deleteDirectory($excludedPath);
            } elseif (File::exists($excludedPath)) {
                File::delete($excludedPath);
            }
        }
    }

    private function addDirectoryToZip(ZipArchive $zip, string $directory, string $zipPrefix): void
    {
        $base = rtrim($directory, DIRECTORY_SEPARATOR).DIRECTORY_SEPARATOR;

        foreach (File::allFiles($directory) as $file) {
            $relativePath = str_replace($base, '', $file->getPathname());
            $relativePath = str_replace(DIRECTORY_SEPARATOR, '/', $relativePath);
            $zipPath = $zipPrefix !== '' ? $zipPrefix.'/'.$relativePath : $relativePath;
            $zip->addFile($file->getPathname(), $zipPath);
        }
    }
}
