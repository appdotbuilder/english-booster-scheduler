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
        Schema::create('rooms', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Room name');
            $table->string('code', 20)->unique()->comment('Room code');
            $table->string('location')->nullable()->comment('Room location/building');
            $table->integer('capacity')->default(20)->comment('Maximum capacity');
            $table->text('facilities')->nullable()->comment('Room facilities');
            $table->boolean('active')->default(true)->comment('Room status');
            $table->timestamps();
            
            $table->index(['active', 'name']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};