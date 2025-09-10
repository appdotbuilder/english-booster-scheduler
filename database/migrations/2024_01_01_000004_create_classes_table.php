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
        Schema::create('classes', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Class name');
            $table->string('code', 20)->unique()->comment('Class code');
            $table->foreignId('level_id')->constrained('levels')->onDelete('cascade');
            $table->foreignId('teacher_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('room_id')->constrained('rooms')->onDelete('cascade');
            $table->time('start_time')->comment('Class start time');
            $table->time('end_time')->comment('Class end time');
            $table->json('days')->comment('Days of the week (array)');
            $table->integer('max_students')->default(20)->comment('Maximum students capacity');
            $table->integer('enrolled_students')->default(0)->comment('Current enrolled students');
            $table->date('start_date')->comment('Course start date');
            $table->date('end_date')->comment('Course end date');
            $table->text('description')->nullable()->comment('Class description');
            $table->decimal('fee', 10, 2)->default(0)->comment('Class fee');
            $table->enum('status', ['active', 'inactive', 'completed'])->default('active');
            $table->timestamps();
            
            $table->index(['status', 'start_date']);
            $table->index('teacher_id');
            $table->index('level_id');
            $table->index('room_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('classes');
    }
};