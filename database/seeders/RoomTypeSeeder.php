<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\RoomType;

class RoomTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            [
                'name' => 'Standard Single',
                'description' => 'Chambre individuelle confortable pour les voyageurs d\'affaires.',
                'capacity' => 1,
                'base_price' => 75.00,
                'amenities' => ['WiFi', 'TV', 'Bureau', 'Climatisation']
            ],
            [
                'name' => 'Standard Double',
                'description' => 'Chambre pour deux personnes avec lit Queen size.',
                'capacity' => 2,
                'base_price' => 110.00,
                'amenities' => ['WiFi', 'TV', 'Minibar', 'Climatisation']
            ],
            [
                'name' => 'Deluxe Suite',
                'description' => 'Suite spacieuse avec salon séparé et vue panoramique.',
                'capacity' => 3,
                'base_price' => 250.00,
                'amenities' => ['WiFi', 'TV 4K', 'Minibar', 'Spa', 'Balcon', 'Climatisation']
            ],
            [
                'name' => 'Family Room',
                'description' => 'Capacité maximale pour les familles avec enfants.',
                'capacity' => 5,
                'base_price' => 180.00,
                'amenities' => ['WiFi', 'TV', 'Kitchenette', 'Climatisation', 'Lits superposés']
            ]
        ];

        foreach ($types as $type) {
            RoomType::firstOrCreate(['name' => $type['name']], $type);
        }
    }
}
