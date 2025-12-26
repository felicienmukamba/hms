<?php

namespace App\Services;

use App\Models\MenuCategory;
use App\Models\MenuItem;
use Illuminate\Support\Collection;

class MenuService
{
    /**
     * Get complete menu with translations for specified locale
     *
     * @param string $locale
     * @return Collection
     */
    public function getMenuByLocale(string $locale = 'fr'): Collection
    {
        $categories = MenuCategory::where('is_active', true)
            ->orderBy('sort_order')
            ->with(['items' => function ($query) {
                $query->where('is_available', true)->orderBy('sort_order');
            }])
            ->get()
            ->map(function ($category) use ($locale) {
                return [
                    'id' => $category->id,
                    'name' => $this->getTranslation($category->name_translations, $locale),
                    'slug' => $category->slug,
                    'items' => $category->items->map(function ($item) use ($locale) {
                        return $this->formatMenuItem($item, $locale);
                    }),
                ];
            });

        return $categories;
    }

    /**
     * Format menu item with translations
     *
     * @param MenuItem $item
     * @param string $locale
     * @return array
     */
    private function formatMenuItem(MenuItem $item, string $locale): array
    {
        return [
            'id' => $item->id,
            'name' => $this->getTranslation($item->name_translations, $locale),
            'description' => $this->getTranslation($item->description_translations, $locale),
            'price' => $item->price,
            'image_url' => $item->image_url,
            'preparation_time' => $item->preparation_time,
            'allergens' => $item->allergens,
            'slug' => $item->slug,
        ];
    }

    /**
     * Get translation from JSON field with fallback
     *
     * @param array|null $translations
     * @param string $locale
     * @param string $fallback
     * @return string|null
     */
    private function getTranslation(?array $translations, string $locale, string $fallback = 'en'): ?string
    {
        if (!$translations) {
            return null;
        }

        return $translations[$locale] 
            ?? $translations[$fallback] 
            ?? $translations['fr'] 
            ?? reset($translations);
    }

    /**
     * Create new menu category
     *
     * @param array $data
     * @return MenuCategory
     */
    public function createCategory(array $data): MenuCategory
    {
        return MenuCategory::create([
            'name_translations' => $data['name_translations'],
            'slug' => $data['slug'] ?? \Str::slug($data['name_translations']['en'] ?? $data['name_translations']['fr']),
            'sort_order' => $data['sort_order'] ?? 0,
            'is_active' => $data['is_active'] ?? true,
        ]);
    }

    /**
     * Create new menu item
     *
     * @param array $data
     * @return MenuItem
     */
    public function createItem(array $data): MenuItem
    {
        return MenuItem::create([
            'category_id' => $data['category_id'],
            'name_translations' => $data['name_translations'],
            'description_translations' => $data['description_translations'] ?? null,
            'slug' => $data['slug'] ?? \Str::slug($data['name_translations']['en'] ?? $data['name_translations']['fr']),
            'price' => $data['price'],
            'image_url' => $data['image_url'] ?? null,
            'is_available' => $data['is_available'] ?? true,
            'preparation_time' => $data['preparation_time'] ?? null,
            'allergens' => $data['allergens'] ?? [],
            'sort_order' => $data['sort_order'] ?? 0,
        ]);
    }
}
