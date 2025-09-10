<?php

namespace Database\Seeders;

use App\Models\Level;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class LevelSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $levels = [
            [
                'name' => 'Beginner',
                'code' => 'A1',
                'description' => 'Basic level for complete beginners. Learn fundamental vocabulary and simple grammar structures.',
                'active' => true,
            ],
            [
                'name' => 'Elementary',
                'code' => 'A2',
                'description' => 'Elementary level for basic communication. Build on beginner knowledge with more complex structures.',
                'active' => true,
            ],
            [
                'name' => 'Intermediate',
                'code' => 'B1',
                'description' => 'Intermediate level for confident communication. Express ideas clearly and understand complex texts.',
                'active' => true,
            ],
            [
                'name' => 'Upper Intermediate',
                'code' => 'B2',
                'description' => 'Upper intermediate level for fluent communication. Handle complex topics and abstract concepts.',
                'active' => true,
            ],
            [
                'name' => 'Advanced',
                'code' => 'C1',
                'description' => 'Advanced level for near-native proficiency. Use language effectively for academic and professional purposes.',
                'active' => true,
            ],
            [
                'name' => 'Proficiency',
                'code' => 'C2',
                'description' => 'Proficiency level for native-like fluency. Master all aspects of the language with precision and nuance.',
                'active' => true,
            ],
        ];

        foreach ($levels as $level) {
            Level::create($level);
        }
    }
}