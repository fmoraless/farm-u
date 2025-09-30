<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Usuario original
        User::firstOrCreate(
            ['email' => 'mauriciomorales0410@gmail.com'],
            [
                'rut' => '16808624-5',
                'password' => Hash::make('maxy2001'),
                'name' => 'mauricio',
                'apellido_p' => 'Morales'
            ]
        );

        // Usuario de prueba para API
        User::firstOrCreate(
            ['email' => 'test@farm-u.com'],
            [
                'name' => 'Usuario',
                'apellido_p' => 'Prueba',
                'rut' => '12345678-9',
                'password' => Hash::make('password123'),
                'type' => 'user'
            ]
        );

        // Usuario administrador para API
        User::firstOrCreate(
            ['email' => 'admin@farm-u.com'],
            [
                'name' => 'Admin',
                'apellido_p' => 'Sistema',
                'rut' => '11111111-1',
                'password' => Hash::make('admin123'),
                'type' => 'admin'
            ]
        );

        // Usuarios adicionales usando factory
        if (User::count() < 10) {
            User::factory(5)->create();
        }

        echo "Usuarios de prueba creados:\n";
        echo "- Email: test@farm-u.com | Password: password123\n";
        echo "- Email: admin@farm-u.com | Password: admin123\n";
    }
}
