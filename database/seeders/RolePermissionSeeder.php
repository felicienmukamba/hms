<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Permission;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Create Roles
        $admin = Role::create([
            'name' => 'admin',
            'display_name' => 'Administrator',
            'description' => 'Full system access',
        ]);

        $receptionist = Role::create([
            'name' => 'receptionist',
            'display_name' => 'Receptionist',
            'description' => 'Check-in, check-out, room management',
        ]);

        $manager = Role::create([
            'name' => 'manager',
            'display_name' => 'Manager',
            'description' => 'Reports, invoicing, corporate partners',
        ]);

        $kitchenStaff = Role::create([
            'name' => 'kitchen_staff',
            'display_name' => 'Kitchen/Bar Staff',
            'description' => 'Manage orders and menu items',
        ]);

        // Create Permissions
        $permissions = [
            // Bookings
            ['name' => 'bookings.view', 'group' => 'bookings', 'description' => 'View bookings'],
            ['name' => 'bookings.create', 'group' => 'bookings', 'description' => 'Create bookings'],
            ['name' => 'bookings.edit', 'group' => 'bookings', 'description' => 'Edit bookings'],
            ['name' => 'bookings.delete', 'group' => 'bookings', 'description' => 'Delete bookings'],
            
            // Rooms
            ['name' => 'rooms.view', 'group' => 'rooms', 'description' => 'View rooms'],
            ['name' => 'rooms.manage', 'group' => 'rooms', 'description' => 'Manage rooms'],
            
            // Menu
            ['name' => 'menu.view', 'group' => 'menu', 'description' => 'View menu'],
            ['name' => 'menu.manage', 'group' => 'menu', 'description' => 'Manage menu items'],
            
            // Orders
            ['name' => 'orders.view', 'group' => 'orders', 'description' => 'View orders'],
            ['name' => 'orders.process', 'group' => 'orders', 'description' => 'Process orders'],
            
            // Inventory
            ['name' => 'inventory.view', 'group' => 'inventory', 'description' => 'View inventory'],
            ['name' => 'inventory.manage', 'group' => 'inventory', 'description' => 'Manage inventory'],
            
            // Reports
            ['name' => 'reports.view', 'group' => 'reports', 'description' => 'View reports'],
            
            // Settings
            ['name' => 'settings.manage', 'group' => 'settings', 'description' => 'Manage settings'],
        ];

        foreach ($permissions as $permissionData) {
            Permission::create($permissionData);
        }

        // Assign permissions to roles
        $admin->permissions()->attach(Permission::all());
        
        $receptionist->permissions()->attach(
            Permission::whereIn('name', [
                'bookings.view', 'bookings.create', 'bookings.edit',
                'rooms.view', 'orders.view', 'orders.process',
            ])->get()
        );

        $manager->permissions()->attach(
            Permission::whereIn('name', [
                'bookings.view', 'rooms.view', 'menu.view',
                'inventory.view', 'reports.view',
            ])->get()
        );

        $kitchenStaff->permissions()->attach(
            Permission::whereIn('name', [
                'orders.view', 'orders.process', 'menu.view',
            ])->get()
        );
    }
}
