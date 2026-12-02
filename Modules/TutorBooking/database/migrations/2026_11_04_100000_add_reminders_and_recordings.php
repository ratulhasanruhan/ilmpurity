<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tutoring_bookings', function (Blueprint $table) {
            $table->timestamp('reminded_24h_at')->nullable();
            $table->timestamp('reminded_1h_at')->nullable();
            // When the student agreed that the session may be recorded.
            $table->timestamp('recording_consent_at')->nullable();
        });

        Schema::create('tutoring_recordings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('tutoring_bookings')->cascadeOnDelete();
            $table->foreignId('added_by')->constrained('users')->cascadeOnDelete();
            // youtube or link.
            $table->string('source', 16);
            $table->string('url', 500);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tutoring_recordings');

        Schema::table('tutoring_bookings', function (Blueprint $table) {
            $table->dropColumn(['reminded_24h_at', 'reminded_1h_at', 'recording_consent_at']);
        });
    }
};
