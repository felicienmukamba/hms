<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\MenuCategory;
use App\Models\MenuItem;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name_translations' => ['fr' => 'Petit Déjeuner', 'en' => 'Breakfast', 'sw' => 'Chakula cha asubuhi'],
                'slug' => 'petit-dejeuner',
                'items' => [
                    [
                        'name_translations' => ['fr' => 'Omelette Norvégienne', 'en' => 'Norwegian Omelette', 'sw' => 'Omeleti'],
                        'price' => 12.50,
                        'description_translations' => ['fr' => 'Omelette aux fines herbes et saumon fumé.', 'en' => 'Herbed omelette with smoked salmon.'],
                        'allergens' => ['eggs', 'fish']
                    ]
                ]
            ],
            [
                'name_translations' => ['fr' => 'Boissons', 'en' => 'Beverages', 'sw' => 'Vinywaji'],
                'slug' => 'boissons',
                'items' => [
                    [
                        'name_translations' => ['fr' => 'Café Expresso', 'en' => 'Espresso Coffee', 'sw' => 'Kahawa'],
                        'price' => 3.50,
                        'description_translations' => ['fr' => 'Café intense torréfié localement.', 'en' => 'Intense locally roasted coffee.'],
                    ],
                    [
                        'name_translations' => ['fr' => 'Jus d\'Orange Frais', 'en' => 'Fresh Orange Juice', 'sw' => 'Juisi'],
                        'price' => 5.00,
                    ]
                ]
            ]
        ];

        foreach ($categories as $catData) {
            $category = MenuCategory::create([
                'name_translations' => $catData['name_translations'],
                'slug' => $catData['slug'],
                'sort_order' => 0,
                'is_active' => true
            ]);

            foreach ($catData['items'] as $itemData) {
                MenuItem::create([
                    'category_id' => $category->id,
                    'name_translations' => $itemData['name_translations'],
                    'description_translations' => $itemData['description_translations'] ?? null,
                    'slug' => \Illuminate\Support\Str::slug($itemData['name_translations']['en']),
                    'price' => $itemData['price'],
                    'allergens' => $itemData['allergens'] ?? null,
                    'is_available' => true
                ]);
            }
        }
    }
}
