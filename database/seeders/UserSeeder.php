<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::firstOrCreate([
            'email' => 'admin@luxhms.com'
        ], [
            'name' => 'Admin HMS',
            'password' => Hash::make('password'),
            'locale' => 'fr',
            'theme_preference' => 'dark'
        ]);

        $adminRole = Role::where('name', 'admin')->first();
        if ($adminRole) {
            $admin->roles()->syncWithoutDetaching([$adminRole->id]);
        }

        $manager = User::firstOrCreate([
            'email' => 'manager@luxhms.com'
        ], [
            'name' => 'Gestionnaire Lux',
            'password' => Hash::make('password'),
            'locale' => 'fr',
            'theme_preference' => 'system'
        ]);

        $managerRole = Role::where('name', 'manager')->first();
        if ($managerRole) {
            $manager->roles()->syncWithoutDetaching([$managerRole->id]);
        }

        $reception = User::firstOrCreate([
            'email' => 'reception@luxhms.com'
        ], [
            'name' => 'Réceptionniste',
            'password' => Hash::make('password'),
            'locale' => 'fr',
            'theme_preference' => 'light'
        ]);

        $receptionRole = Role::where('name', 'receptionist')->first();
        if ($receptionRole) {
            $reception->roles()->syncWithoutDetaching([$receptionRole->id]);
        }
    }
}
