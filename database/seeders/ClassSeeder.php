<?php

namespace Database\Seeders;

use App\Models\Classes;
use App\Models\Level;
use App\Models\Room;
use App\Models\User;
use App\Models\Enrollment;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ClassSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $levels = Level::all();
        $rooms = Room::all();
        $teachers = User::teachers()->get();
        $students = User::students()->get();

        // Create sample classes
        $classes = [
            [
                'name' => 'Basic English Conversation',
                'code' => 'ENG1001',
                'level_id' => $levels->where('code', 'A1')->first()->id,
                'teacher_id' => $teachers->random()->id,
                'room_id' => $rooms->random()->id,
                'start_time' => '08:00',
                'end_time' => '10:00',
                'days' => ['monday', 'wednesday', 'friday'],
                'max_students' => 20,
                'start_date' => '2024-02-01',
                'end_date' => '2024-05-01',
                'description' => 'Learn basic English conversation skills for everyday situations.',
                'fee' => 1500000,
                'status' => 'active',
            ],
            [
                'name' => 'Elementary Grammar',
                'code' => 'ENG1002',
                'level_id' => $levels->where('code', 'A2')->first()->id,
                'teacher_id' => $teachers->random()->id,
                'room_id' => $rooms->random()->id,
                'start_time' => '10:30',
                'end_time' => '12:30',
                'days' => ['tuesday', 'thursday'],
                'max_students' => 15,
                'start_date' => '2024-02-01',
                'end_date' => '2024-05-01',
                'description' => 'Master elementary grammar structures and rules.',
                'fee' => 1200000,
                'status' => 'active',
            ],
            [
                'name' => 'Business English',
                'code' => 'ENG2001',
                'level_id' => $levels->where('code', 'B1')->first()->id,
                'teacher_id' => $teachers->random()->id,
                'room_id' => $rooms->random()->id,
                'start_time' => '19:00',
                'end_time' => '21:00',
                'days' => ['monday', 'wednesday'],
                'max_students' => 25,
                'start_date' => '2024-02-15',
                'end_date' => '2024-05-15',
                'description' => 'Professional English for business communication and presentations.',
                'fee' => 2000000,
                'status' => 'active',
            ],
            [
                'name' => 'TOEFL Preparation',
                'code' => 'ENG3001',
                'level_id' => $levels->where('code', 'B2')->first()->id,
                'teacher_id' => $teachers->random()->id,
                'room_id' => $rooms->random()->id,
                'start_time' => '13:00',
                'end_time' => '15:00',
                'days' => ['saturday', 'sunday'],
                'max_students' => 20,
                'start_date' => '2024-03-01',
                'end_date' => '2024-06-01',
                'description' => 'Intensive TOEFL test preparation course.',
                'fee' => 2500000,
                'status' => 'active',
            ],
            [
                'name' => 'Advanced Speaking',
                'code' => 'ENG4001',
                'level_id' => $levels->where('code', 'C1')->first()->id,
                'teacher_id' => $teachers->random()->id,
                'room_id' => $rooms->random()->id,
                'start_time' => '16:00',
                'end_time' => '18:00',
                'days' => ['friday'],
                'max_students' => 12,
                'start_date' => '2024-02-10',
                'end_date' => '2024-05-10',
                'description' => 'Advanced speaking skills for fluent communication.',
                'fee' => 1800000,
                'status' => 'active',
            ],
        ];

        foreach ($classes as $classData) {
            $class = Classes::create($classData);
            
            // Enroll random students to each class
            $enrollmentCount = random_int(5, min($class->max_students - 5, $students->count()));
            $selectedStudents = $students->random($enrollmentCount);
            
            foreach ($selectedStudents as $student) {
                Enrollment::create([
                    'student_id' => $student->id,
                    'class_id' => $class->id,
                    'enrolled_date' => fake()->dateTimeBetween('-1 month', 'now')->format('Y-m-d'),
                    'status' => 'enrolled',
                    'paid_fee' => $class->fee,
                    'notes' => null,
                ]);
            }
            
            // Update enrolled students count
            $class->update(['enrolled_students' => $enrollmentCount]);
        }
    }
}