<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tutoring_availability_rules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('profile_id')->constrained('tutoring_profiles')->cascadeOnDelete();
            // 0 = Sunday ... 6 = Saturday, in the tutor's own time zone.
            $table->unsignedTinyInteger('weekday');
            $table->time('starts_at');
            $table->time('ends_at');
            $table->timestamps();

            $table->index(['profile_id', 'weekday']);
        });

        Schema::create('tutoring_availability_exceptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('profile_id')->constrained('tutoring_profiles')->cascadeOnDelete();
            $table->date('date');
            $table->string('kind');
            // Null times mean the whole day.
            $table->time('starts_at')->nullable();
            $table->time('ends_at')->nullable();
            $table->string('note')->nullable();
            $table->timestamps();

            $table->index(['profile_id', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tutoring_availability_exceptions');
        Schema::dropIfExists('tutoring_availability_rules');
    }
};
