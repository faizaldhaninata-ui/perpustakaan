<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });

        // Insert default
        DB::table('settings')->insert([
            ['key' => 'fine_per_day', 'value' => '2000'],
            ['key' => 'max_borrow_days', 'value' => '7'],
            ['key' => 'max_books', 'value' => '3'],
        ]);
    }

    public function down()
    {
        Schema::dropIfExists('settings');
    }
};