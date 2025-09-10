<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('enrollments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('class_id')->constrained('classes')->onDelete('cascade');
            $table->date('enrolled_date')->default(now());
            $table->enum('status', ['enrolled', 'completed', 'dropped'])->default('enrolled');
            $table->decimal('paid_fee', 10, 2)->default(0)->comment('Amount paid');
            $table->text('notes')->nullable()->comment('Enrollment notes');
            $table->timestamps();
            
            $table->unique(['student_id', 'class_id']);
            $table->index(['student_id', 'status']);
            $table->index(['class_id', 'status']);
            $table->index('enrolled_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('enrollments');
    }
};