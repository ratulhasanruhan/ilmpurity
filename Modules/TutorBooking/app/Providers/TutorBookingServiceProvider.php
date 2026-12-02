<?php

namespace Modules\TutorBooking\Providers;

use App\Contracts\EarningsSource;
use App\Support\Payments\PayableRegistry;
use Illuminate\Support\Facades\Gate;
use Modules\TutorBooking\Console\Commands\RebuildRatingsCommand;
use Modules\TutorBooking\Console\Commands\ReconcileLedgerCommand;
use Modules\TutorBooking\Console\Commands\TutoringTickCommand;
use Modules\TutorBooking\Contracts\BusyIntervalSource;
use Modules\TutorBooking\Contracts\MeetingProvider;
use Modules\TutorBooking\Http\Middleware\RunTickFallback;
use Modules\TutorBooking\Meetings\JitsiMeetingProvider;
use Modules\TutorBooking\Models\Booking;
use Modules\TutorBooking\Payments\TutorBookingPayable;
use Modules\TutorBooking\Payments\TutoringEarnings;
use Modules\TutorBooking\Policies\BookingPolicy;
use Modules\TutorBooking\Services\MailConfigurator;
use Modules\TutorBooking\Services\TickService;
use Modules\TutorBooking\Services\TutoringSettings;
use Modules\TutorBooking\Support\BookingBusyIntervals;
use Nwidart\Modules\Support\ModuleServiceProvider;

class TutorBookingServiceProvider extends ModuleServiceProvider
{
    /**
     * The name of the module.
     */
    protected string $name = 'TutorBooking';

    /**
     * The lowercase version of the module name.
     */
    protected string $nameLower = 'tutorbooking';

    /**
     * Command classes to register.
     *
     * @var string[]
     */
    protected array $commands = [
        TutoringTickCommand::class,
        RebuildRatingsCommand::class,
        ReconcileLedgerCommand::class,
    ];

    /**
     * Provider classes to register.
     *
     * @var string[]
     */
    protected array $providers = [
        EventServiceProvider::class,
        RouteServiceProvider::class,
    ];

    public function register(): void
    {
        parent::register();

        $this->app->singleton(TutoringSettings::class);
        $this->app->singleton(TickService::class);
        $this->app->singleton(MailConfigurator::class);
        $this->app->bind(BusyIntervalSource::class, BookingBusyIntervals::class);
        $this->app->singleton(TutoringEarnings::class);
        $this->app->tag(TutoringEarnings::class, EarningsSource::class);
        $this->app->bind(MeetingProvider::class, JitsiMeetingProvider::class);
    }

    public function boot(): void
    {
        parent::boot();

        // Time-based work needs no cron: a throttled run after any web response.
        $this->app['router']->pushMiddlewareToGroup('web', RunTickFallback::class);

        Gate::policy(Booking::class, BookingPolicy::class);

        // Bookings are paid for through the Billing gateways.
        $this->app->make(PayableRegistry::class)->register(
            TutorBookingPayable::TYPE,
            fn () => $this->app->make(TutorBookingPayable::class),
        );
    }
}
