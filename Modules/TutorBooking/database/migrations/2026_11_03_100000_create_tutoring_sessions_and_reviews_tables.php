<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tutoring_attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('tutoring_bookings')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            // tutor or student, as of the time of the join.
            $table->string('role', 16);
            $table->timestamp('first_joined_at');
            $table->timestamp('last_joined_at');
            $table->unsignedInteger('joins')->default(1);
            $table->unique(['booking_id', 'user_id']);
        });

        Schema::create('tutoring_reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->unique()->constrained('tutoring_bookings')->cascadeOnDelete();
            $table->foreignId('profile_id')->constrained('tutoring_profiles')->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->unsignedTinyInteger('rating');
            $table->text('comment')->nullable();
            $table->boolean('would_rebook')->nullable();
            $table->text('reply')->nullable();
            $table->timestamp('replied_at')->nullable();
            // visible or hidden (moderated by an admin).
            $table->string('status', 16)->default('visible');
            $table->timestamps();

            $table->index(['profile_id', 'status', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tutoring_reviews');
        Schema::dropIfExists('tutoring_attendances');
    }
};
