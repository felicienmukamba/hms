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
        Schema::create('inventory_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('inventory_categories')->onDelete('restrict');
            
            $table->string('name');
            $table->string('sku')->unique();
            $table->text('description')->nullable();
            
            $table->integer('quantity_in_stock')->default(0);
            $table->integer('minimum_stock_level')->default(0); // Alert threshold
            
            $table->string('unit'); // piece, bottle, kg, liter
            $table->decimal('unit_cost', 10, 2)->default(0);
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_items');
    }
};
