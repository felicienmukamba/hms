<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Room extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'room_number',
        'room_type_id',
        'status',
        'floor',
        'notes',
        'qr_code_token',
        'qr_code_generated_at',
    ];

    protected $casts = [
        'qr_code_generated_at' => 'datetime',
    ];

    public function roomType(): BelongsTo
    {
        return $this->belongsTo(RoomType::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    /**
     * Get active booking for this room
     */
    public function activeBooking()
    {
        return $this->bookings()
            ->where('status', 'checked_in')
            ->whereDate('check_in_date', '<=', now())
            ->whereDate('check_out_date', '>=', now())
            ->first();
    }

    /**
     * Check if room is available
     */
    public function isAvailable(): bool
    {
        return $this->status === 'available';
    }

    /**
     * Generate new QR code token
     */
    public function regenerateQRToken(): void
    {
        $this->qr_code_token = bin2hex(random_bytes(32));
        $this->qr_code_generated_at = now();
        $this->save();
    }

    /**
     * Boot method
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($room) {
            if (empty($room->qr_code_token)) {
                $room->qr_code_token = bin2hex(random_bytes(32));
                $room->qr_code_generated_at = now();
            }
        });
    }
}
