<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Room;
use App\Models\RoomType;

class RoomSeeder extends Seeder
{
    public function run(): void
    {
        $types = RoomType::all();

        foreach ($types as $type) {
            $prefix = match($type->name) {
                'Standard Single' => '1',
                'Standard Double' => '2',
                'Deluxe Suite' => '4',
                'Family Room' => '3',
                default => '0'
            };

            for ($i = 1; $i <= 5; $i++) {
                Room::firstOrCreate([
                    'room_number' => $prefix . str_pad($i, 2, '0', STR_PAD_LEFT)
                ], [
                    'room_type_id' => $type->id,
                    'status' => 'available',
                    'floor' => $prefix,
                    'notes' => 'Chambre prête pour occupation.',
                    'qr_code_token' => bin2hex(random_bytes(16)),
                    'qr_code_generated_at' => now()
                ]);
            }
        }
    }
}
