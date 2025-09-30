<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->firstName(),
            'apellido_p' => fake()->lastName(),
            'email' => fake()->unique()->safeEmail(),
            'rut' => fake()->unique()->numerify('########-#'),
            'email_verified_at' => now(),
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Create a test user with known credentials
     */
    public function testUser(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Usuario',
            'apellido_p' => 'Prueba',
            'email' => 'test@farm-u.com',
            'rut' => '12345678-9',
            'password' => Hash::make('password123'),
        ]);
    }

    /**
     * Create an admin user
     */
    public function admin(): static
    {
        return $this->state(fn (array $attributes) => [
            'name' => 'Admin',
            'apellido_p' => 'Sistema',
            'email' => 'admin@farm-u.com',
            'rut' => '11111111-1',
            'type' => 'admin',
            'password' => Hash::make('admin123'),
        ]);
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
