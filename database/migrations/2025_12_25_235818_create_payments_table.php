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
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->string('payment_number')->unique(); // PAY-2025-001
            $table->foreignId('booking_id')->constrained()->onDelete('restrict');
            
            $table->decimal('amount', 10, 2);
            $table->enum('payment_method', [
                'cash',
                'card',
                'stripe',
                'mobile_money_maishapay',
                'bank_transfer'
            ]);
            
            $table->string('transaction_reference')->nullable(); // External transaction ID
            $table->enum('status', ['pending', 'completed', 'failed', 'refunded'])->default('pending');
            
            $table->text('notes')->nullable();
            $table->json('gateway_response')->nullable(); // Store API response
            
            $table->timestamp('paid_at')->nullable();
            $table->foreignId('processed_by')->nullable()->constrained('users')->onDelete('set null');
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
