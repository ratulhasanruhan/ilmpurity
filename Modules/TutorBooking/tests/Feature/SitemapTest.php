<?php

use App\Services\Plugins\PluginManagerService;
use App\Services\SitemapBuilder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Modules\TutorBooking\Models\TutorProfile;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->statusPath = base_path('modules_statuses.json');
    $this->originalStatuses = File::get($this->statusPath);
    seedRenderableSystem();
});

afterEach(function () {
    File::put($this->statusPath, $this->originalStatuses);
});

/**
 * @return array<int, string>
 */
function sitemapUrls(): array
{
    return collect(app(SitemapBuilder::class)->build()->getTags())->map(fn ($tag) => $tag->url)->all();
}

it('lists the directory and every approved tutor', function () {
    $approved = TutorProfile::factory()->approved()->create();
    TutorProfile::factory()->pending()->create();
    TutorProfile::factory()->suspended()->create();

    $urls = sitemapUrls();

    expect($urls)->toContain(route('tutoring.tutors.index'))
        ->toContain(route('tutoring.subjects.index'))
        ->toContain(route('tutoring.tutors.show', $approved->slug))
        ->and(collect($urls)->filter(fn (string $url) => str_contains($url, '/tutoring/tutors/')))->toHaveCount(1);
});

it('leaves tutoring out while the plugin is disabled', function () {
    TutorProfile::factory()->approved()->create();

    app(PluginManagerService::class)->toggleCoreModule('TutorBooking', false);

    expect(collect(sitemapUrls())->filter(fn (string $url) => str_contains($url, '/tutoring')))->toBeEmpty();
});
