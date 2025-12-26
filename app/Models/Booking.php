<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Booking extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'booking_number',
        'client_type',
        'client_id',
        'room_id',
        'created_by',
        'check_in_date',
        'check_out_date',
        'actual_check_in',
        'actual_check_out',
        'number_of_guests',
        'room_rate',
        'extras_total',
        'total_amount',
        'discount',
        'status',
        'special_requests',
        'notes',
    ];

    protected $casts = [
        'check_in_date' => 'datetime',
        'check_out_date' => 'datetime',
        'actual_check_in' => 'datetime',
        'actual_check_out' => 'datetime',
        'room_rate' => 'decimal:2',
        'extras_total' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'discount' => 'decimal:2',
    ];

    /**
     * Polymorphic relation: Guest or CorporatePartner
     */
    public function client(): MorphTo
    {
        return $this->morphTo();
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function isCorporate(): bool
    {
        return $this->client_type === 'corporate';
    }

    /**
     * Check if immediate payment is required
     */
    public function requiresImmediatePayment(): bool
    {
        return $this->client_type === 'guest';
    }

    /**
     * Calculate total amount including room charges and extras
     */
    public function calculateTotal(): float
    {
        $nights = $this->check_in_date->diffInDays($this->check_out_date);
        $roomTotal = $this->room_rate * $nights;
        $extrasTotal = $this->orders()->sum('total');
        
        $subtotal = $roomTotal + $extrasTotal;
        $total = $subtotal - $this->discount;

        return round($total, 2);
    }

    /**
     * Update extras and recalculate total
     */
    public function updateExtras(): void
    {
        $this->extras_total = $this->orders()->sum('total');
        $this->total_amount = $this->calculateTotal();
        $this->save();
    }

    /**
     * Check if booking is currently active (checked in)
     */
    public function isActive(): bool
    {
        return $this->status === 'checked_in';
    }

    /**
     * Generate unique booking number
     */
    public static function generateBookingNumber(): string
    {
        $year = date('Y');
        $lastBooking = static::whereYear('created_at', $year)
            ->orderBy('id', 'desc')
            ->first();

        $nextNumber = $lastBooking ? ((int) substr($lastBooking->booking_number, -3)) + 1 : 1;

        return 'BK-' . $year . '-' . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);
    }

    /**
     * Boot method for model events
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($booking) {
            if (empty($booking->booking_number)) {
                $booking->booking_number = static::generateBookingNumber();
            }
        });
    }
}
