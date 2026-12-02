<?php

namespace Modules\TutorBooking\Console\Commands;

use Illuminate\Console\Command;
use Modules\TutorBooking\Services\TickService;

class TutoringTickCommand extends Command
{
    protected $signature = 'tutoring:tick {--source=manual : Who triggered the tick}';

    protected $description = 'Run the tutoring time-based tasks: hold expiry, no-shows, escrow release and reminders';

    public function handle(TickService $tick): int
    {
        $source = (string) $this->option('source');

        $report = $tick->run($source);

        foreach ($report->handled as $task => $count) {
            $this->line("{$task}: {$count}");
        }

        foreach ($report->errors as $task => $message) {
            $this->error("{$task} failed: {$message}");
        }

        $this->info("Tick finished in {$report->durationMs} ms.");

        return $report->errors === [] ? self::SUCCESS : self::FAILURE;
    }
}
