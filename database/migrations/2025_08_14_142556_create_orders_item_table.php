<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('orders_item_table', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('order_table')->onDelete('cascade'); // reference custom order table
            $table->foreignId('product_id')->constrained('products')->onDelete('cascade');   // reference products table
            $table->integer('quantity')->default(1);
            $table->decimal('price', 10, 2);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders_item_table');
    }
};
