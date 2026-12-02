<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('type')->default('digital')->after('slug')->index();
            $table->double('delivery_fee', 10, 2)->nullable()->after('discount_price');
        });

        Schema::table('product_orders', function (Blueprint $table) {
            $table->string('order_number')->nullable()->unique()->after('id');
            $table->string('type')->default('digital')->after('order_number')->index();
            $table->string('status')->default('delivered')->after('type')->index();
            $table->string('payment_status')->default('paid')->after('status')->index();
            $table->decimal('delivery_fee', 10, 2)->default(0)->after('tax');

            $table->string('shipping_name')->nullable();
            $table->string('shipping_phone')->nullable();
            $table->text('shipping_address')->nullable();
            $table->string('shipping_city')->nullable();
            $table->string('shipping_postal_code')->nullable();

            $table->unsignedBigInteger('payment_history_id')->nullable()->index();

            // Reserved for future variants/attributes (e.g. {"color": "Red"}).
            $table->json('options')->nullable();

            $table->timestamp('delivered_at')->nullable();
            $table->timestamp('canceled_at')->nullable();
        });

        DB::table('product_orders')->orderBy('id')->each(function ($order) {
            DB::table('product_orders')
                ->where('id', $order->id)
                ->update(['order_number' => 'ORD-'.str_pad((string) $order->id, 6, '0', STR_PAD_LEFT)]);
        });

        Schema::create('product_shipping_drafts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->unsignedInteger('quantity')->default(1);
            $table->string('name');
            $table->string('phone');
            $table->text('address');
            $table->string('city');
            $table->string('postal_code');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_shipping_drafts');

        Schema::table('product_orders', function (Blueprint $table) {
            $table->dropColumn([
                'order_number', 'type', 'status', 'payment_status', 'delivery_fee',
                'shipping_name', 'shipping_phone', 'shipping_address', 'shipping_city', 'shipping_postal_code',
                'payment_history_id', 'options', 'delivered_at', 'canceled_at',
            ]);
        });

        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['type', 'delivery_fee']);
        });
    }
};
