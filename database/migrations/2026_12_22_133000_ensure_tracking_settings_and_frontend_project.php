<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('settings')) {
            $this->ensureSetting('meta_pixel', 'Meta Pixel Settings', [
                'pixel_enabled' => false,
                'pixel_id' => '',
                'capi_enabled' => false,
                'access_token' => '',
                'test_event_code' => '',
            ]);

            $this->ensureSetting('google_analytics', 'Google Analytics Settings', [
                'analytics_enabled' => false,
                'measurement_id' => '',
                'mp_enabled' => false,
                'api_secret' => '',
                'debug_mode' => false,
            ]);
        }

        if (Schema::hasTable('projects') && DB::table('projects')->count() === 0) {
            $system = Schema::hasTable('settings')
                ? DB::table('settings')->where('type', 'system')->first()
                : null;
            $fields = $system && is_string($system->fields)
                ? json_decode($system->fields, true)
                : [];
            $fields = is_array($fields) ? $fields : [];

            DB::table('projects')->insert([
                'type' => 'real',
                'name' => (string) ($fields['name'] ?? 'Website'),
                'title' => (string) ($fields['title'] ?? 'Website'),
                'description' => (string) ($fields['description'] ?? ''),
                'favicon' => '/favicon.ico',
                'theme_color' => 'Zinc',
                'theme_config' => ':root { --background: hsl(0 0% 100%); --foreground: hsl(240 10% 3.9%); }',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        // Keep the settings and project. Removing them would blank the admin pages again.
    }

    /**
     * @param  array<string, mixed>  $fields
     */
    private function ensureSetting(string $type, string $title, array $fields): void
    {
        $exists = DB::table('settings')
            ->where('type', $type)
            ->whereNull('sub_type')
            ->exists();

        if ($exists) {
            return;
        }

        DB::table('settings')->insert([
            'type' => $type,
            'sub_type' => null,
            'title' => $title,
            'fields' => json_encode($fields),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
};
