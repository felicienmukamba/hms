<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class CorporatePartner extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'company_name',
        'tax_id',
        'email',
        'phone',
        'billing_address',
        'credit_limit',
        'current_balance',
        'billing_cycle',
        'payment_terms_days',
        'contact_person_name',
        'contact_person_phone',
        'status',
    ];

    protected $casts = [
        'credit_limit' => 'decimal:2',
        'current_balance' => 'decimal:2',
    ];

    /**
     * Polymorphic relationship to bookings
     */
    public function bookings(): MorphMany
    {
        return $this->morphMany(Booking::class, 'client');
    }

    /**
     * Invoices for this corporate partner
     */
    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class);
    }

    /**
     * Check if credit limit is exceeded
     */
    public function isCreditLimitExceeded(): bool
    {
        return $this->current_balance >= $this->credit_limit;
    }

    /**
     * Get available credit
     */
    public function getAvailableCreditAttribute(): float
    {
        return max(0, $this->credit_limit - $this->current_balance);
    }

    /**
     * Update balance
     */
    public function addToBalance(float $amount): void
    {
        $this->current_balance += $amount;
        $this->save();
    }

    public function deductFromBalance(float $amount): void
    {
        $this->current_balance -= $amount;
        $this->save();
    }
}
