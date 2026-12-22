<?php

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Modules\Frontend\Models\Project;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withoutVite();
});

it('creates missing analytics settings so the admin pages can render', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    Setting::query()->whereIn('type', ['google_analytics', 'meta_pixel'])->delete();

    $this->actingAs($admin)
        ->get(route('google-analytics.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('dashboard/settings/google-analytics')
            ->has('googleAnalytics.id')
            ->has('googleAnalytics.fields'));

    $this->actingAs($admin)
        ->get(route('meta-pixel.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('dashboard/settings/meta-pixel')
            ->has('metaPixel.id')
            ->has('metaPixel.fields'));

    expect(Setting::query()->where('type', 'google_analytics')->exists())->toBeTrue()
        ->and(Setting::query()->where('type', 'meta_pixel')->exists())->toBeTrue();
});

it('creates a frontend project so the admin pages screen can render', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    DB::table('project_pages')->delete();
    Project::query()->delete();

    $this->actingAs($admin)
        ->get(route('frontend-pages.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('project.id')
            ->has('project.pages'));

    expect(Project::query()->count())->toBe(1);
});
