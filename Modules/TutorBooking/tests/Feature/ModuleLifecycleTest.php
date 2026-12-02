<?php

use App\Exceptions\PluginInstallException;
use App\Models\User;
use App\Services\Plugins\PluginManagerService;
use App\Services\Plugins\PluginZipValidator;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Nwidart\Modules\Facades\Module;

uses(RefreshDatabase::class);

beforeEach(function () {
    useAppVersion('9.9.9');
    $this->statusPath = base_path('modules_statuses.json');
    $this->originalStatuses = File::get($this->statusPath);
});

afterEach(function () {
    File::put($this->statusPath, $this->originalStatuses);
});

it('is a bundled core module that depends on Billing', function () {
    $official = json_decode(File::get(base_path('Modules/official-plugins.json')), true)['plugins'];

    expect(config('plugins.core_modules'))->toContain('TutorBooking')
        ->and(config('plugins.unlisted_core_modules'))->not->toContain('TutorBooking')
        ->and($official)->not->toContain('TutorBooking')
        ->and(config('plugins.dependencies.TutorBooking'))->toBe(['Billing']);
});

it('declares the compatibility fields the installer checks', function () {
    $manifest = json_decode(File::get(base_path('Modules/TutorBooking/module.json')), true);

    expect($manifest['frontend_contract'])->toBe((int) config('plugins.frontend_contract'))
        ->and($manifest['requires_app'])->toStartWith('>=');
});

it('disappears behind a 404 while the module is switched off', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)->get(route('tutoring.admin.settings.edit'))->assertOk();

    app(PluginManagerService::class)->toggleCoreModule('TutorBooking', false);

    expect(Module::isEnabled('TutorBooking'))->toBeFalse();

    $this->actingAs($admin)->get(route('tutoring.admin.settings.edit'))->assertNotFound();
});

it('can be switched back on', function () {
    $manager = app(PluginManagerService::class);

    $manager->toggleCoreModule('TutorBooking', false);
    $manager->toggleCoreModule('TutorBooking', true);

    expect(Module::isEnabled('TutorBooking'))->toBeTrue();
});

it('is not installable as an uploaded plugin any more', function () {
    $zipPath = storage_path('framework/testing/tutorbooking-'.uniqid().'.zip');
    File::ensureDirectoryExists(dirname($zipPath));

    $this->artisan('make:plugin', ['module' => 'TutorBooking', '--output' => $zipPath])->assertSuccessful();

    try {
        expect(fn () => app(PluginZipValidator::class)->validate($zipPath))
            ->toThrow(PluginInstallException::class, 'is a core module');
    } finally {
        File::delete($zipPath);
    }
});

it('cannot be switched through the uploaded plugin path', function () {
    expect(fn () => app(PluginManagerService::class)->toggle('TutorBooking', false))
        ->toThrow(PluginInstallException::class, 'cannot be toggled');
});
