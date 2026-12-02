<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tutoring_ledger_entries', function (Blueprint $table) {
            $table->id();
            // gateway, platform_escrow, tax_payable, tutor_available, platform_commission, student_credit.
            $table->string('account', 32);
            // payment, refund, release.
            $table->string('type', 24);
            // Signed minor units. Every booking's entries add up to zero.
            $table->bigInteger('amount_minor');
            $table->string('currency', 8);
            $table->foreignId('booking_id')->nullable()->constrained('tutoring_bookings')->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->json('meta')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['user_id', 'account']);
            $table->index(['booking_id', 'type']);
        });

        Schema::table('tutoring_bookings', function (Blueprint $table) {
            $table->timestamp('release_at')->nullable();
            $table->timestamp('released_at')->nullable();
            $table->unsignedInteger('commission_minor')->nullable();
            $table->unsignedInteger('tutor_net_minor')->nullable();

            $table->index(['status', 'release_at']);
        });
    }

    public function down(): void
    {
        Schema::table('tutoring_bookings', function (Blueprint $table) {
            $table->dropIndex(['status', 'release_at']);
            $table->dropColumn(['release_at', 'released_at', 'commission_minor', 'tutor_net_minor']);
        });

        Schema::dropIfExists('tutoring_ledger_entries');
    }
};
