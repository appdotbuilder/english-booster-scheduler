<?php

use App\Http\Controllers\ClassController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EnrollmentController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Welcome page showcasing English Booster
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard based on user role
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Class management routes
    Route::resource('classes', ClassController::class);
    
    // Enrollment routes
    Route::resource('enrollments', EnrollmentController::class)->except(['create', 'edit']);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';