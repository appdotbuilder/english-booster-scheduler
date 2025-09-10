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
        Schema::create('levels', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Level name (e.g., Beginner, Intermediate)');
            $table->string('code', 10)->unique()->comment('Level code (e.g., A1, B1)');
            $table->text('description')->nullable()->comment('Level description');
            $table->boolean('active')->default(true)->comment('Level status');
            $table->timestamps();
            
            $table->index(['active', 'name']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('levels');
    }
};