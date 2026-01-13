<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@admin.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        User::firstOrCreate(
            ['email' => 'client@client.com'],
            [
                'name' => 'Client User',
                'password' => Hash::make('password123'),
                'role' => 'client',
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Luxe Apt - Downtown'],
            [
                'description' => 'Apartamento de lujo en el corazón de la ciudad. Incluye terraza y vistas panorámicas. Perfectamente ubicado cerca de centros comerciales.',
                'price' => 220000,
                'stock' => 10,
                'category' => 'Apartamento',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Tranquil Home - Suburbia'],
            [
                'description' => 'Hogar tranquilo y acogedor en zona residencial. Ideal para familias con jardín trasero.',
                'price' => 350000,
                'stock' => 5,
                'category' => 'Casa',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Modern Studio - City Center'],
            [
                'description' => 'Studio moderno y funcional en el centro comercial. Perfecto para profesionales jóvenes.',
                'price' => 150000,
                'stock' => 15,
                'category' => 'Apartamento',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Penthouse Executive'],
            [
                'description' => 'Penthouse de clase mundial con todas las comodidades. Ascensor privado y helipuerto.',
                'price' => 850000,
                'stock' => 2,
                'category' => 'Penthouse',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Cozy Cottage - Countryside'],
            [
                'description' => 'Casita acogedora en el campo. Ideal para retirarse o vivir en paz. Incluye huerta.',
                'price' => 85000,
                'stock' => 8,
                'category' => 'Casa',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Luxury Duplex - Beachfront'],
            [
                'description' => 'Dúplex de lujo frente a la playa. Acceso directo a arena blanca y agua cristalina.',
                'price' => 520000,
                'stock' => 3,
                'category' => 'Duplex',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Investment Complex - Mall Zone'],
            [
                'description' => 'Complejo de inversión con múltiples unidades comerciales. Generador de ingresos garantizado.',
                'price' => 1200000,
                'stock' => 1,
                'category' => 'Comercial',
                'image' => null,
            ]
        );

        Product::firstOrCreate(
            ['name' => 'Smart Condo - Tech District'],
            [
                'description' => 'Condominio inteligente con automatización del hogar. Área de amenidades modernas.',
                'price' => 280000,
                'stock' => 12,
                'category' => 'Condominio',
                'image' => null,
            ]
        );
    }
}
