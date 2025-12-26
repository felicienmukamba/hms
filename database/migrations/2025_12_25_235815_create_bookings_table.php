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
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_number')->unique(); // BK-2025-001
            
            // Polymorphic relation to Guest or CorporatePartner
            $table->morphs('client'); // creates client_id and client_type
            
            $table->foreignId('room_id')->constrained()->onDelete('restrict');
            $table->foreignId('created_by')->nullable()->constrained('users')->onDelete('set null');
            
            $table->dateTime('check_in_date');
            $table->dateTime('check_out_date');
            $table->dateTime('actual_check_in')->nullable();
            $table->dateTime('actual_check_out')->nullable();
            
            $table->integer('number_of_guests');
            $table->decimal('room_rate', 10, 2); // Rate at booking time
            $table->decimal('extras_total', 10, 2)->default(0); // Room service, mini-bar
            $table->decimal('total_amount', 10, 2); // Calculated total
            $table->decimal('discount', 10, 2)->default(0);
            
            $table->enum('status', [
                'pending',      // Reserved but not checked in
                'confirmed',    // Confirmed reservation
                'checked_in',   // Currently occupying
                'checked_out',  // Completed
                'cancelled',    // Cancelled
                'no_show'       // Didn't show up
            ])->default('pending');
            
            $table->text('special_requests')->nullable();
            $table->text('notes')->nullable();
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
