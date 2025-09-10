<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Classes;
use App\Models\User;
use App\Models\Level;
use App\Models\Room;
use App\Models\Enrollment;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard based on user role.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isAdmin()) {
            $stats = [
                'total_classes' => Classes::count(),
                'active_classes' => Classes::active()->count(),
                'total_students' => User::students()->count(),
                'total_teachers' => User::teachers()->count(),
                'total_enrollments' => Enrollment::where('status', 'enrolled')->count(),
                'total_levels' => Level::active()->count(),
                'total_rooms' => Room::active()->count(),
            ];

            $recent_classes = Classes::with(['level', 'teacher', 'room'])
                ->latest()
                ->take(5)
                ->get();

            $recent_enrollments = Enrollment::with(['student', 'class.level'])
                ->latest()
                ->take(10)
                ->get();

            return Inertia::render('admin/dashboard', [
                'stats' => $stats,
                'recent_classes' => $recent_classes,
                'recent_enrollments' => $recent_enrollments,
            ]);
        } elseif ($user->isTeacher()) {
            $my_classes = Classes::with(['level', 'room', 'students'])
                ->where('teacher_id', $user->id)
                ->active()
                ->get();

            $upcoming_classes = $my_classes->filter(function ($class) {
                return $class->start_date >= now()->format('Y-m-d');
            });

            $total_students = $my_classes->sum('enrolled_students');

            return Inertia::render('teacher/dashboard', [
                'my_classes' => $my_classes,
                'upcoming_classes' => $upcoming_classes,
                'total_students' => $total_students,
            ]);
        } else {
            $my_enrollments = Enrollment::with(['class.level', 'class.teacher', 'class.room'])
                ->where('student_id', $user->id)
                ->where('status', 'enrolled')
                ->get();

            $available_classes = Classes::with(['level', 'teacher', 'room'])
                ->active()
                ->whereNotIn('id', $my_enrollments->pluck('class_id'))
                ->whereRaw('enrolled_students < max_students')
                ->get();

            return Inertia::render('student/dashboard', [
                'my_enrollments' => $my_enrollments,
                'available_classes' => $available_classes,
            ]);
        }
    }
}