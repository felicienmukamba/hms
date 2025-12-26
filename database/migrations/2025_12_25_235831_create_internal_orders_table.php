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
        // For housekeeping or restocking
        Schema::create('internal_orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number')->unique(); // IO-2025-001
            
            $table->enum('order_type', ['room_supply', 'restock']); // Room-specific or general restock
            $table->foreignId('room_id')->nullable()->constrained()->onDelete('set null'); // Null if restock
            $table->foreignId('requested_by')->constrained('users')->onDelete('restrict');
            
            $table->enum('status', ['pending', 'approved', 'fulfilled', 'cancelled'])->default('pending');
            
            $table->text('notes')->nullable();
            $table->timestamp('fulfilled_at')->nullable();
            $table->foreignId('fulfilled_by')->nullable()->constrained('users')->onDelete('set null');
            
            $table->timestamps();
        });

        Schema::create('internal_order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('internal_order_id')->constrained()->onDelete('cascade');
            $table->foreignId('inventory_item_id')->constrained()->onDelete('restrict');
            $table->integer('quantity_requested');
            $table->integer('quantity_fulfilled')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('internal_order_items');
        Schema::dropIfExists('internal_orders');
    }
};
