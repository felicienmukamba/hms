<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class MenuItem extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'category_id',
        'name_translations',
        'description_translations',
        'slug',
        'price',
        'image_url',
        'is_available',
        'preparation_time',
        'allergens',
        'sort_order',
        'inventory_item_id',
    ];

    protected $casts = [
        'name_translations' => 'array',
        'description_translations' => 'array',
        'price' => 'decimal:2',
        'is_available' => 'boolean',
        'allergens' => 'array',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(MenuCategory::class, 'category_id');
    }

    public function inventoryItem(): BelongsTo
    {
        return $this->belongsTo(InventoryItem::class);
    }

    /**
     * Get translated name
     */
    public function getNameAttribute(): string
    {
        $locale = app()->getLocale();
        return $this->name_translations[$locale] 
            ?? $this->name_translations['fr'] 
            ?? $this->name_translations['en'] 
            ?? 'Untitled Item';
    }

    /**
     * Get translated description
     */
    public function getDescriptionAttribute(): ?string
    {
        if (!$this->description_translations) {
            return null;
        }

        $locale = app()->getLocale();
        return $this->description_translations[$locale] 
            ?? $this->description_translations['fr'] 
            ?? $this->description_translations['en'] 
            ?? null;
    }
}
