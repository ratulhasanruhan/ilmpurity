<?php

use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('settings')) {
            return;
        }

        Setting::firstOrCreate(
            ['type' => 'payment', 'sub_type' => 'eps'],
            [
                'title' => 'EPS Settings',
                'fields' => [
                    'active' => false,
                    'test_mode' => false,
                    'currency' => 'BDT',
                    'username' => '',
                    'password' => '',
                    'hashkey' => '',
                    'merchant_id' => '',
                    'store_id' => '',
                    'device_type_id' => 1,
                ],
            ]
        );
    }

    public function down(): void
    {
        if (Schema::hasTable('settings')) {
            Setting::where('type', 'payment')->where('sub_type', 'eps')->delete();
        }
    }
};
