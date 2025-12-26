<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MenuCategory extends Model
{
    protected $fillable = [
        'name_translations',
        'slug',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'name_translations' => 'array',
        'is_active' => 'boolean',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(MenuItem::class, 'category_id');
    }

    /**
     * Get translated name for current locale
     */
    public function getNameAttribute(): string
    {
        $locale = app()->getLocale();
        return $this->name_translations[$locale] 
            ?? $this->name_translations['fr'] 
            ?? $this->name_translations['en'] 
            ?? 'Untitled Category';
    }
}
