<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('course_sections', function (Blueprint $table) {
            // Null = top-level section. Non-null = nested inside that section,
            // giving sections arbitrary depth alongside lessons and quizzes.
            $table->foreignId('parent_id')
                ->nullable()
                ->after('course_id')
                ->constrained('course_sections')
                ->cascadeOnDelete();

            // Explicit ordering of a section's mixed children, as a list of
            // "type:id" refs (lesson:5, quiz:3, section:9). Null = fall back
            // to each child's own sort/created ordering.
            $table->json('children_order')->nullable()->after('parent_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('course_sections', function (Blueprint $table) {
            $table->dropConstrainedForeignId('parent_id');
            $table->dropColumn('children_order');
        });
    }
};
