<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Define Categories
        $categories = [
            'bookings' => ['view', 'create', 'update', 'delete', 'check-in', 'check-out'],
            'rooms' => ['view', 'create', 'update', 'delete', 'maintenance'],
            'clients' => ['view', 'create', 'update', 'delete'],
            'financials' => ['view', 'create', 'refund', 'invoicing'],
            'inventory' => ['view', 'manage', 'restock'],
            'menu' => ['view', 'manage', 'orders'],
            'users' => ['view', 'create', 'update', 'delete'],
            'settings' => ['view', 'update']
        ];

        $allPermissions = [];
        foreach ($categories as $group => $actions) {
            foreach ($actions as $action) {
                $permission = Permission::firstOrCreate([
                    'name' => "$group.$action",
                    'group' => $group,
                    'description' => "Permet de $action les $group"
                ]);
                $allPermissions[] = $permission->id;
            }
        }

        // Create Roles
        $admin = Role::firstOrCreate([
            'name' => 'admin',
            'display_name' => 'Administrateur',
            'description' => 'Accès complet au système'
        ]);
        $admin->permissions()->sync($allPermissions);

        $manager = Role::firstOrCreate([
            'name' => 'manager',
            'display_name' => 'Gérant',
            'description' => 'Gestion opérationnelle et rapports'
        ]);
        // Manage everything except system settings and user deletion
        $managerPermissions = Permission::whereNotIn('group', ['settings'])->where('name', '!=', 'users.delete')->pluck('id');
        $manager->permissions()->sync($managerPermissions);

        $receptionist = Role::firstOrCreate([
            'name' => 'receptionist',
            'display_name' => 'Réceptionniste',
            'description' => 'Gestion des clients et réservations'
        ]);
        $receptionistPermissions = Permission::whereIn('group', ['bookings', 'clients', 'rooms', 'menu'])->pluck('id');
        $receptionist->permissions()->sync($receptionistPermissions);
    }
}
