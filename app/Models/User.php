<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    public function products()
    {
        return $this->hasMany(Product::class); // A user can sell many products
    }

    public function orders()
    {
        return $this->hasMany(Order::class); // A user can make many orders
    }
}
