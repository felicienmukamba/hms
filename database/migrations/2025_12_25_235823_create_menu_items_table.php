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
        Schema::create('menu_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('menu_categories')->onDelete('cascade');
            
            $table->json('name_translations'); // {"fr": "Salade César", "en": "Caesar Salad", "sw": "Saladi ya Caesar"}
            $table->json('description_translations')->nullable();
            
            $table->string('slug')->unique();
            $table->decimal('price', 10, 2);
            $table->string('image_url')->nullable();
            
            $table->boolean('is_available')->default(true);
            $table->integer('preparation_time')->nullable(); // minutes
            $table->json('allergens')->nullable(); // ["gluten", "dairy"]
            
            $table->integer('sort_order')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('menu_items');
    }
};
