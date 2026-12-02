<?php

namespace Modules\TutorBooking\Console\Commands;

use Illuminate\Console\Command;
use Modules\TutorBooking\Models\TutorProfile;
use Modules\TutorBooking\Services\ReviewService;

class RebuildRatingsCommand extends Command
{
    protected $signature = 'tutoring:rebuild-ratings';

    protected $description = 'Recompute every tutor\'s rating from their visible reviews';

    public function handle(ReviewService $reviews): int
    {
        $count = 0;

        TutorProfile::query()->each(function (TutorProfile $profile) use ($reviews, &$count) {
            $reviews->refreshRating($profile);
            $count++;
        }, 200);

        $this->info("Rebuilt ratings for {$count} tutors.");

        return self::SUCCESS;
    }
}
