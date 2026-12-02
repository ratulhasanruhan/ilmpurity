<?php

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Modules\TutorBooking\Contracts\TickTask;
use Modules\TutorBooking\Http\Middleware\RunTickFallback;
use Modules\TutorBooking\Services\TickService;

uses(RefreshDatabase::class);

final class CountingTickTask implements TickTask
{
    public static int $runs = 0;

    public function name(): string
    {
        return 'counting';
    }

    public function run(CarbonImmutable $now): int
    {
        self::$runs++;

        return 3;
    }
}

final class FailingTickTask implements TickTask
{
    public function name(): string
    {
        return 'failing';
    }

    public function run(CarbonImmutable $now): int
    {
        throw new RuntimeException('boom');
    }
}

beforeEach(function () {
    CountingTickTask::$runs = 0;
    Cache::flush();
    $this->tick = new TickService([FailingTickTask::class, CountingTickTask::class]);
});

it('runs every task and reports how much each handled', function () {
    $report = $this->tick->run('manual');

    expect($report->handled)->toBe(['counting' => 3])
        ->and($report->source)->toBe('manual')
        ->and(CountingTickTask::$runs)->toBe(1);
});

it('keeps going when one task fails and reports its error', function () {
    $report = $this->tick->run();

    expect($report->errors)->toBe(['failing' => 'boom'])
        ->and($report->handled)->toHaveKey('counting');
});

it('remembers the last run', function () {
    expect($this->tick->lastRun())->toBeNull();

    $this->tick->run('manual');

    expect($this->tick->lastRun())
        ->toMatchArray(['source' => 'manual', 'handled' => ['counting' => 3]])
        ->and($this->tick->lastRun()['errors'])->toBe(['failing' => 'boom']);
});

it('runs a throttled tick once per interval', function () {
    expect($this->tick->runThrottled('web'))->not->toBeNull()
        ->and($this->tick->runThrottled('web'))->toBeNull()
        ->and(CountingTickTask::$runs)->toBe(1);

    Cache::forget('tutoring.tick.throttle');

    expect($this->tick->runThrottled('web'))->not->toBeNull()
        ->and(CountingTickTask::$runs)->toBe(2);
});

it('does not start a tick while another one is running', function () {
    $lock = Cache::lock('tutoring.tick.running', 120);
    $lock->get();

    expect($this->tick->runThrottled('web'))->toBeNull()
        ->and(CountingTickTask::$runs)->toBe(0);

    $lock->release();
});

it('releases the lock even when the tick throws', function () {
    $tick = new TickService([CountingTickTask::class]);

    $tick->runThrottled('web');
    Cache::forget('tutoring.tick.throttle');

    expect($tick->runThrottled('web'))->not->toBeNull();
});

it('does not register anything on the Laravel scheduler', function () {
    $event = collect(app(Schedule::class)->events())
        ->first(fn ($event) => str_contains((string) $event->command, 'tutoring:'));

    expect($event)->toBeNull();
});

it('records a manual run of the command', function () {
    $this->artisan('tutoring:tick')->assertSuccessful();

    expect(app(TickService::class)->lastRun()['source'])->toBe('manual');
});

it('fails the command when a task fails', function () {
    config(['tutorbooking.tick_tasks' => [FailingTickTask::class]]);
    app()->forgetInstance(TickService::class);

    $this->artisan('tutoring:tick')->assertFailed();
});

it('ticks after the response on any web page, with no cron needed', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)->get(route('tutoring.admin.settings.edit'))->assertOk();

    expect(app(TickService::class)->lastRun()['source'])->toBe('web');
});

it('runs on every web request, not only on tutoring pages', function () {
    expect(app('router')->getMiddlewareGroups()['web'])->toContain(RunTickFallback::class);
});

it('lets an admin run the tasks by hand', function () {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)
        ->post(route('tutoring.admin.settings.tick'))
        ->assertRedirect()
        ->assertSessionHas('success');

    expect(app(TickService::class)->lastRun()['source'])->toBe('manual');
});
