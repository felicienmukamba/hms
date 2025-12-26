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
        // Corporate clients (B2B)
        Schema::create('corporate_partners', function (Blueprint $table) {
            $table->id();
            $table->string('company_name');
            $table->string('tax_id')->nullable(); // VAT/Tax registration number
            $table->string('email');
            $table->string('phone');
            $table->text('billing_address');
            $table->decimal('credit_limit', 12, 2)->default(0);
            $table->decimal('current_balance', 12, 2)->default(0); // Running balance
            $table->enum('billing_cycle', ['weekly', 'monthly'])->default('monthly');
            $table->integer('payment_terms_days')->default(30); // Net 30, etc.
            $table->string('contact_person_name')->nullable();
            $table->string('contact_person_phone')->nullable();
            $table->enum('status', ['active', 'suspended', 'inactive'])->default('active');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('corporate_partners');
    }
};
