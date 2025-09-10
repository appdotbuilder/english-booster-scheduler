<?php

namespace Database\Factories;

use App\Models\Classes;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Enrollment>
 */
class EnrollmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'student_id' => User::factory()->student(),
            'class_id' => Classes::factory(),
            'enrolled_date' => fake()->dateTimeBetween('-1 month', 'now')->format('Y-m-d'),
            'status' => fake()->randomElement(['enrolled', 'completed', 'dropped']),
            'paid_fee' => fake()->randomFloat(2, 500000, 2000000),
            'notes' => fake()->optional()->sentence(),
        ];
    }

    /**
     * Indicate that the enrollment is active.
     */
    public function enrolled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'enrolled',
        ]);
    }

    /**
     * Indicate that the enrollment is completed.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
            'enrolled_date' => fake()->dateTimeBetween('-6 months', '-3 months')->format('Y-m-d'),
        ]);
    }

    /**
     * Indicate that the student dropped the class.
     */
    public function dropped(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'dropped',
            'notes' => 'Student requested to drop the class',
        ]);
    }
}