<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateTestUser extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'user:create-test {--email=test@farm-u.com} {--password=password123} {--name=Usuario} {--apellido=Prueba} {--admin}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a test user for API testing';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $email = $this->option('email');
        $password = $this->option('password');
        $name = $this->option('name');
        $apellido = $this->option('apellido');
        $isAdmin = $this->option('admin');

        // Check if user already exists
        if (User::where('email', $email)->exists()) {
            $this->error("User with email {$email} already exists!");
            return 1;
        }

        // Generate a unique RUT
        $rut = rand(10000000, 99999999) . '-' . rand(0, 9);

        $user = User::create([
            'name' => $name,
            'apellido_p' => $apellido,
            'email' => $email,
            'rut' => $rut,
            'password' => Hash::make($password),
            'type' => $isAdmin ? 'admin' : 'user',
        ]);

        $this->info("Test user created successfully!");
        $this->line("Email: {$user->email}");
        $this->line("Password: {$password}");
        $this->line("Type: " . ($isAdmin ? 'Admin' : 'User'));
        $this->line("RUT: {$user->rut}");

        $this->newLine();
        $this->comment("You can now use these credentials to login via Postman:");
        $this->comment("POST http://localhost:8000/api/auth/login");
        $this->comment("Body: {\"email\": \"{$email}\", \"password\": \"{$password}\"}");

        return 0;
    }
}
