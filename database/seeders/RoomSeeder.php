<?php

namespace Database\Seeders;

use App\Models\Room;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RoomSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rooms = [
            [
                'name' => 'Room 101',
                'code' => 'R101',
                'location' => 'Building A - Floor 1',
                'capacity' => 20,
                'facilities' => 'Projector, Whiteboard, AC, Audio System',
                'active' => true,
            ],
            [
                'name' => 'Room 102',
                'code' => 'R102',
                'location' => 'Building A - Floor 1',
                'capacity' => 15,
                'facilities' => 'TV, Whiteboard, AC',
                'active' => true,
            ],
            [
                'name' => 'Room 201',
                'code' => 'R201',
                'location' => 'Building A - Floor 2',
                'capacity' => 25,
                'facilities' => 'Projector, Smart Board, AC, Audio System, WiFi',
                'active' => true,
            ],
            [
                'name' => 'Room 202',
                'code' => 'R202',
                'location' => 'Building A - Floor 2',
                'capacity' => 30,
                'facilities' => 'Projector, Whiteboard, AC, Audio System, Microphone',
                'active' => true,
            ],
            [
                'name' => 'Conference Room',
                'code' => 'CR01',
                'location' => 'Main Building',
                'capacity' => 40,
                'facilities' => 'Large Projector, Smart Board, AC, Audio System, Microphone, WiFi',
                'active' => true,
            ],
            [
                'name' => 'Lab Room',
                'code' => 'LAB1',
                'location' => 'Building B - Floor 1',
                'capacity' => 12,
                'facilities' => 'Computers, Headphones, Language Learning Software',
                'active' => true,
            ],
        ];

        foreach ($rooms as $room) {
            Room::create($room);
        }
    }
}