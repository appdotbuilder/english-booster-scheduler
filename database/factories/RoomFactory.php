<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Room>
 */
class RoomFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $roomNumber = fake()->numberBetween(101, 305);
        
        return [
            'name' => 'Room ' . $roomNumber,
            'code' => 'R' . $roomNumber,
            'location' => fake()->randomElement(['Building A', 'Building B', 'Main Building']),
            'capacity' => fake()->randomElement([15, 20, 25, 30]),
            'facilities' => fake()->randomElements([
                'Projector', 'Whiteboard', 'AC', 'Audio System', 'TV', 'WiFi'
            ], fake()->numberBetween(2, 4)),
            'active' => fake()->boolean(95),
        ];
    }

    /**
     * Indicate that the room is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'active' => true,
        ]);
    }

    /**
     * Indicate that the room has large capacity.
     */
    public function large(): static
    {
        return $this->state(fn (array $attributes) => [
            'capacity' => fake()->numberBetween(25, 40),
            'facilities' => fake()->randomElements([
                'Projector', 'Whiteboard', 'AC', 'Audio System', 'TV', 'WiFi', 'Microphone'
            ], fake()->numberBetween(4, 6)),
        ]);
    }
}