<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEnrollmentRequest;
use App\Models\Classes;
use App\Models\Enrollment;
use Inertia\Inertia;

class EnrollmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isAdmin()) {
            $enrollments = Enrollment::with(['student', 'class.level', 'class.teacher'])
                ->latest()
                ->paginate(15);
        } elseif ($user->isStudent()) {
            $enrollments = Enrollment::with(['class.level', 'class.teacher', 'class.room'])
                ->where('student_id', $user->id)
                ->latest()
                ->paginate(15);
        } else {
            // Teachers can see enrollments for their classes
            $classIds = $user->teachingClasses()->pluck('id');
            $enrollments = Enrollment::with(['student', 'class.level'])
                ->whereIn('class_id', $classIds)
                ->latest()
                ->paginate(15);
        }

        return Inertia::render('enrollments/index', [
            'enrollments' => $enrollments,
            'can_manage' => $user->isAdmin(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreEnrollmentRequest $request)
    {
        $user = auth()->user();
        $class = Classes::findOrFail($request->class_id);

        // Check if class has available spots
        if (!$class->hasAvailableSpots()) {
            return back()->withErrors(['error' => 'This class is full.']);
        }

        // Check if user is already enrolled
        $existingEnrollment = Enrollment::where('student_id', $user->id)
            ->where('class_id', $class->id)
            ->first();

        if ($existingEnrollment) {
            return back()->withErrors(['error' => 'You are already enrolled in this class.']);
        }

        // Create enrollment
        Enrollment::create([
            'student_id' => $user->id,
            'class_id' => $class->id,
            'enrolled_date' => now()->format('Y-m-d'),
            'status' => 'enrolled',
            'paid_fee' => $class->fee,
            'notes' => $request->notes,
        ]);

        // Update enrolled students count
        $class->increment('enrolled_students');

        return redirect()->route('classes.show', $class)
            ->with('success', 'Successfully enrolled in the class!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Enrollment $enrollment)
    {
        $user = auth()->user();
        
        // Authorization check
        if (!$user->isAdmin() && 
            !($user->isStudent() && $enrollment->student_id === $user->id) &&
            !($user->isTeacher() && $enrollment->class->teacher_id === $user->id)) {
            abort(403);
        }

        $enrollment->load(['student', 'class.level', 'class.teacher', 'class.room']);

        return Inertia::render('enrollments/show', [
            'enrollment' => $enrollment,
            'can_manage' => $user->isAdmin(),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Enrollment $enrollment)
    {
        $user = auth()->user();
        
        // Authorization check
        if (!$user->isAdmin() && 
            !($user->isStudent() && $enrollment->student_id === $user->id)) {
            abort(403);
        }

        $class = $enrollment->class;
        
        // Update status to dropped instead of deleting
        $enrollment->update(['status' => 'dropped']);
        
        // Decrease enrolled students count
        $class->decrement('enrolled_students');

        $message = $user->isAdmin() ? 'Student enrollment cancelled successfully.' : 'You have successfully dropped from the class.';

        return redirect()->route('enrollments.index')
            ->with('success', $message);
    }
}