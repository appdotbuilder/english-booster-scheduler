<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Classes;
use App\Models\Enrollment;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Run specific seeders
        $this->call([
            LevelSeeder::class,
            RoomSeeder::class,
            UserSeeder::class,
            ClassSeeder::class,
        ]);
    }
}