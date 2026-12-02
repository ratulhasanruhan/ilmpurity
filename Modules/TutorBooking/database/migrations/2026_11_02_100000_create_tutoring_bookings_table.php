<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tutoring_bookings', function (Blueprint $table) {
            $table->id();
            // Public identifier used in every URL; ids are never exposed.
            $table->uuid('uuid')->unique();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('profile_id')->constrained('tutoring_profiles')->cascadeOnDelete();
            $table->foreignId('subject_id')->nullable()->constrained('tutoring_subjects')->nullOnDelete();

            $table->string('type')->default('single');
            $table->string('status');

            $table->timestamp('starts_at');
            $table->timestamp('ends_at');
            $table->unsignedSmallInteger('duration_min');

            // Amounts are integers in the minor unit of the payment currency.
            // list_price is what the session is worth to the tutor; price is
            // what the student is charged (lower or zero for a free first session).
            $table->unsignedInteger('list_price_minor');
            $table->unsignedInteger('price_minor');
            $table->unsignedInteger('tax_minor')->default(0);
            $table->string('currency', 3);
            $table->boolean('is_trial')->default(false);
            $table->boolean('is_free_first')->default(false);

            $table->string('approval_mode');
            $table->timestamp('hold_expires_at')->nullable();
            $table->timestamp('respond_by')->nullable();

            $table->text('student_notes')->nullable();
            $table->string('meeting_provider')->nullable();
            $table->string('meeting_url')->nullable();

            $table->timestamp('paid_at')->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->string('cancelled_by')->nullable();
            $table->string('cancel_reason')->nullable();
            // Share of the price returned to the student on cancellation.
            $table->unsignedTinyInteger('refund_percent')->nullable();

            // Payment history row in Billing; no foreign key across modules.
            $table->unsignedBigInteger('payment_history_id')->nullable()->index();
            $table->string('payment_transaction_id')->nullable()->unique();

            $table->timestamps();

            $table->index(['profile_id', 'starts_at']);
            $table->index(['student_id', 'status']);
            $table->index(['status', 'hold_expires_at']);
            $table->index(['status', 'respond_by']);
        });

        Schema::create('tutoring_booking_events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('tutoring_bookings')->cascadeOnDelete();
            $table->string('from_status')->nullable();
            $table->string('to_status');
            $table->foreignId('actor_id')->nullable()->constrained('users')->nullOnDelete();
            // student, tutor, admin or system.
            $table->string('actor_type');
            $table->string('reason')->nullable();
            $table->json('meta')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index('booking_id');
        });

        Schema::create('tutoring_reschedule_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained('tutoring_bookings')->cascadeOnDelete();
            $table->foreignId('proposed_by')->constrained('users')->cascadeOnDelete();
            $table->timestamp('new_starts_at');
            $table->timestamp('new_ends_at');
            $table->string('status')->default('pending');
            $table->string('reason')->nullable();
            $table->timestamp('expires_at');
            $table->timestamp('responded_at')->nullable();
            $table->timestamps();

            $table->index(['booking_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tutoring_reschedule_requests');
        Schema::dropIfExists('tutoring_booking_events');
        Schema::dropIfExists('tutoring_bookings');
    }
};
