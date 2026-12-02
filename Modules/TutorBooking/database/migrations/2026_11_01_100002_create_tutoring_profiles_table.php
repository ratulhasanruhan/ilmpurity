<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tutoring_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            // Set when the tutor is approved and linked to the core instructor record.
            $table->foreignId('instructor_id')->nullable()->constrained('instructors')->nullOnDelete();
            $table->string('slug')->unique();

            $table->string('headline')->nullable();
            $table->text('bio')->nullable();
            $table->string('teaching_style')->nullable();
            $table->json('best_for')->nullable();
            $table->unsignedSmallInteger('experience_years')->default(0);
            // Amounts are integers in the minor unit (cents) of the platform currency.
            $table->unsignedInteger('hourly_rate_minor')->default(0);
            $table->unsignedInteger('trial_rate_minor')->nullable();
            $table->string('timezone', 64)->default('UTC');
            $table->string('country')->nullable();
            $table->string('city')->nullable();
            $table->json('languages')->nullable();
            $table->string('intro_video_url')->nullable();

            $table->string('status')->default('draft');
            $table->unsignedTinyInteger('onboarding_step')->default(1);
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->timestamp('featured_until')->nullable();

            $table->string('booking_mode')->nullable();
            $table->decimal('commission_override', 5, 2)->nullable();

            $table->decimal('rating_avg', 3, 2)->default(0);
            $table->unsignedInteger('rating_count')->default(0);
            $table->unsignedInteger('sessions_completed')->default(0);
            $table->string('badge')->nullable();

            $table->timestamps();

            $table->index(['status', 'rating_avg']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tutoring_profiles');
    }
};
