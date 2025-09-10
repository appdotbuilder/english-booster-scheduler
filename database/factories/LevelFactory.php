<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Level>
 */
class LevelFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $levels = [
            ['name' => 'Beginner', 'code' => 'A1'],
            ['name' => 'Elementary', 'code' => 'A2'],
            ['name' => 'Intermediate', 'code' => 'B1'],
            ['name' => 'Upper Intermediate', 'code' => 'B2'],
            ['name' => 'Advanced', 'code' => 'C1'],
            ['name' => 'Proficiency', 'code' => 'C2'],
        ];

        $level = fake()->randomElement($levels);

        return [
            'name' => $level['name'],
            'code' => $level['code'],
            'description' => fake()->paragraph(),
            'active' => fake()->boolean(90),
        ];
    }

    /**
     * Indicate that the level is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'active' => true,
        ]);
    }

    /**
     * Indicate that the level is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'active' => false,
        ]);
    }
}