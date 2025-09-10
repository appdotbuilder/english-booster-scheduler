<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreClassRequest;
use App\Http\Requests\UpdateClassRequest;
use App\Models\Classes;
use App\Models\Level;
use App\Models\Room;
use App\Models\User;
use Inertia\Inertia;

class ClassController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isAdmin()) {
            $classes = Classes::with(['level', 'teacher', 'room'])
                ->latest()
                ->paginate(10);
        } elseif ($user->isTeacher()) {
            $classes = Classes::with(['level', 'room', 'students'])
                ->where('teacher_id', $user->id)
                ->latest()
                ->paginate(10);
        } else {
            // Students see available classes they can enroll in
            $enrolledClassIds = $user->enrollments()->where('status', 'enrolled')->pluck('class_id');
            $classes = Classes::with(['level', 'teacher', 'room'])
                ->active()
                ->whereNotIn('id', $enrolledClassIds)
                ->whereRaw('enrolled_students < max_students')
                ->latest()
                ->paginate(10);
        }

        return Inertia::render('classes/index', [
            'classes' => $classes,
            'can_manage' => $user->isAdmin(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        if (!auth()->user()->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $levels = Level::active()->get();
        $rooms = Room::active()->get();
        $teachers = User::teachers()->active()->get();

        return Inertia::render('classes/create', [
            'levels' => $levels,
            'rooms' => $rooms,
            'teachers' => $teachers,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreClassRequest $request)
    {
        $class = Classes::create($request->validated());

        return redirect()->route('classes.show', $class)
            ->with('success', 'Class created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Classes $class)
    {
        $class->load(['level', 'teacher', 'room', 'enrollments.student']);

        $user = auth()->user();
        $isEnrolled = false;
        $canEnroll = false;

        if ($user->isStudent()) {
            $isEnrolled = $user->enrollments()
                ->where('class_id', $class->id)
                ->where('status', 'enrolled')
                ->exists();
            $canEnroll = !$isEnrolled && $class->hasAvailableSpots() && $class->status === 'active';
        }

        return Inertia::render('classes/show', [
            'class' => $class,
            'is_enrolled' => $isEnrolled,
            'can_enroll' => $canEnroll,
            'can_manage' => $user->isAdmin(),
            'is_teacher' => $user->isTeacher() && $user->id === $class->teacher_id,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Classes $class)
    {
        if (!auth()->user()->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $levels = Level::active()->get();
        $rooms = Room::active()->get();
        $teachers = User::teachers()->active()->get();

        return Inertia::render('classes/edit', [
            'class' => $class,
            'levels' => $levels,
            'rooms' => $rooms,
            'teachers' => $teachers,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateClassRequest $request, Classes $class)
    {
        $class->update($request->validated());

        return redirect()->route('classes.show', $class)
            ->with('success', 'Class updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Classes $class)
    {
        if (!auth()->user()->isAdmin()) {
            abort(403, 'Access denied.');
        }

        $class->delete();

        return redirect()->route('classes.index')
            ->with('success', 'Class deleted successfully.');
    }
}