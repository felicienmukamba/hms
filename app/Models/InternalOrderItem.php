<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InternalOrderItem extends Model
{
    protected $fillable = [
        'internal_order_id',
        'inventory_item_id',
        'quantity_requested',
        'quantity_fulfilled',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(InternalOrder::class, 'internal_order_id');
    }

    public function inventoryItem(): BelongsTo
    {
        return $this->belongsTo(InventoryItem::class);
    }
}
