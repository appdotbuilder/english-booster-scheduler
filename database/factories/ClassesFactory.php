<?php

namespace Database\Factories;

use App\Models\Level;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Classes>
 */
class ClassesFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $startTime = fake()->time('H:i', '18:00');
        $endTime = date('H:i', strtotime($startTime . ' + 2 hours'));
        $startDate = fake()->dateTimeBetween('now', '+1 month')->format('Y-m-d');
        $endDate = date('Y-m-d', strtotime($startDate . ' + 3 months'));

        return [
            'name' => fake()->randomElement([
                'English Conversation',
                'Business English',
                'TOEFL Preparation',
                'IELTS Preparation',
                'General English',
                'Grammar Focus',
                'Speaking Club',
                'Writing Workshop'
            ]),
            'code' => 'ENG' . fake()->unique()->numberBetween(1000, 9999),
            'level_id' => Level::factory(),
            'teacher_id' => User::factory()->teacher(),
            'room_id' => Room::factory(),
            'start_time' => $startTime,
            'end_time' => $endTime,
            'days' => fake()->randomElements(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], fake()->numberBetween(2, 3)),
            'max_students' => fake()->randomElement([15, 20, 25]),
            'enrolled_students' => 0,
            'start_date' => $startDate,
            'end_date' => $endDate,
            'description' => fake()->paragraph(),
            'fee' => fake()->randomFloat(2, 500000, 2000000),
            'status' => fake()->randomElement(['active', 'inactive']),
        ];
    }

    /**
     * Indicate that the class is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
        ]);
    }

    /**
     * Indicate that the class is completed.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
            'start_date' => fake()->dateTimeBetween('-6 months', '-3 months')->format('Y-m-d'),
            'end_date' => fake()->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
        ]);
    }

    /**
     * Indicate that the class has students enrolled.
     */
    public function withStudents(): static
    {
        return $this->state(function (array $attributes) {
            $maxStudents = $attributes['max_students'] ?? 20;
            return [
                'enrolled_students' => fake()->numberBetween(5, $maxStudents - 5),
            ];
        });
    }
}