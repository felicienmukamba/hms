<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class InternalOrder extends Model
{
    protected $fillable = [
        'order_number',
        'order_type',
        'room_id',
        'requested_by',
        'status',
        'notes',
        'fulfilled_at',
        'fulfilled_by',
    ];

    protected $casts = [
        'fulfilled_at' => 'datetime',
    ];

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function requestedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'requested_by');
    }

    public function fulfilledBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'fulfilled_by');
    }

    public function items(): HasMany
    {
        return $this->hasMany(InternalOrderItem::class);
    }
}
