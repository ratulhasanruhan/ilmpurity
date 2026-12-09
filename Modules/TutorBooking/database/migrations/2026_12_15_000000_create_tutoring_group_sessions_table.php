<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // One group session a tutor runs for many students at once. Each paid
        // seat is an ordinary tutoring_bookings row with type 'group' and this
        // table's id, so payments, reminders, ledger and dashboards all work
        // unchanged.
        Schema::create('tutoring_group_sessions', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('profile_id')->constrained('tutoring_profiles')->cascadeOnDelete();
            $table->foreignId('subject_id')->nullable()->constrained('tutoring_subjects')->nullOnDelete();
            $table->string('title');
            $table->text('description')->nullable();
            $table->timestamp('starts_at');
            $table->timestamp('ends_at');
            $table->unsignedSmallInteger('duration_min');
            $table->string('delivery')->default('online');
            $table->string('location')->nullable();
            $table->unsignedSmallInteger('min_participants')->default(1);
            $table->unsignedSmallInteger('max_participants');
            $table->unsignedInteger('price_minor');
            $table->string('currency', 3);
            // Bookings close at this time; the session confirms once enough
            // seats are paid, and cancels if the deadline passes without them.
            $table->timestamp('booking_deadline');
            $table->string('status')->default('open');
            $table->string('meeting_provider')->nullable();
            $table->string('meeting_url')->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->string('cancel_reason')->nullable();
            $table->timestamps();

            $table->index(['profile_id', 'starts_at']);
            $table->index(['status', 'booking_deadline']);
            $table->index(['status', 'starts_at']);
        });

        Schema::table('tutoring_bookings', function (Blueprint $table) {
            $table->foreignId('group_session_id')->nullable()->after('subject_id')
                ->constrained('tutoring_group_sessions')->cascadeOnDelete();
            // pending | processed for paid bookings awaiting a manual refund.
            $table->string('refund_status')->nullable()->after('refund_percent');
        });

        Schema::table('tutoring_profiles', function (Blueprint $table) {
            $table->json('social_links')->nullable()->after('intro_video_url');
        });
    }

    public function down(): void
    {
        Schema::table('tutoring_profiles', function (Blueprint $table) {
            $table->dropColumn('social_links');
        });

        Schema::table('tutoring_bookings', function (Blueprint $table) {
            $table->dropConstrainedForeignId('group_session_id');
            $table->dropColumn('refund_status');
        });

        Schema::dropIfExists('tutoring_group_sessions');
    }
};
