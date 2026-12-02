<?php

namespace Modules\TutorBooking\Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;
use Modules\TutorBooking\Services\TutoringSettings;

class TutorBookingDatabaseSeeder extends Seeder
{
    /**
     * Create the settings row. It starts empty: every value then follows the
     * defaults shipped in config, and only what an admin changes is stored.
     */
    public function run(): void
    {
        Setting::query()->firstOrCreate(
            ['type' => TutoringSettings::TYPE, 'sub_type' => null],
            ['title' => 'Tutoring Settings', 'fields' => []],
        );

        // php artisan module:seed TutorBooking --class=TutorBookingDatabaseSeeder
    }
}
