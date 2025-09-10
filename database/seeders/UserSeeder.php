<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Administrator',
            'email' => 'admin@englishbooster.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
            'phone' => '081234567890',
            'address' => 'Sidoarjo, East Java',
            'birth_date' => '1980-01-15',
            'gender' => 'male',
            'active' => true,
            'email_verified_at' => now(),
        ]);

        // Create sample teachers
        $teachers = [
            [
                'name' => 'Sarah Johnson',
                'email' => 'sarah@englishbooster.com',
                'phone' => '081234567891',
                'birth_date' => '1985-03-20',
                'gender' => 'female',
            ],
            [
                'name' => 'Michael Brown',
                'email' => 'michael@englishbooster.com',
                'phone' => '081234567892',
                'birth_date' => '1982-07-12',
                'gender' => 'male',
            ],
            [
                'name' => 'Emily Davis',
                'email' => 'emily@englishbooster.com',
                'phone' => '081234567893',
                'birth_date' => '1988-11-05',
                'gender' => 'female',
            ],
            [
                'name' => 'David Wilson',
                'email' => 'david@englishbooster.com',
                'phone' => '081234567894',
                'birth_date' => '1983-09-18',
                'gender' => 'male',
            ],
        ];

        foreach ($teachers as $teacher) {
            User::create(array_merge($teacher, [
                'password' => Hash::make('teacher123'),
                'role' => 'teacher',
                'address' => 'Sidoarjo, East Java',
                'active' => true,
                'email_verified_at' => now(),
            ]));
        }

        // Create sample students
        User::factory()->count(20)->student()->create([
            'password' => Hash::make('student123'),
        ]);
    }
}