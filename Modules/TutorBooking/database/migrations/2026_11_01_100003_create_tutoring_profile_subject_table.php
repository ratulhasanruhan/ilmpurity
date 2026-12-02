<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tutoring_profile_subject', function (Blueprint $table) {
            $table->id();
            $table->foreignId('profile_id')->constrained('tutoring_profiles')->cascadeOnDelete();
            $table->foreignId('subject_id')->constrained('tutoring_subjects')->cascadeOnDelete();
            $table->string('level')->nullable();
            $table->unsignedInteger('rate_override_minor')->nullable();
            $table->timestamps();

            $table->unique(['profile_id', 'subject_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tutoring_profile_subject');
    }
};
