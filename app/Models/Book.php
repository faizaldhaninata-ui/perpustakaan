<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = [
        'category_id', 'title', 'author', 'isbn', 'stock', 
        'cover', 'description', 'publish_year', 'publisher'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function borrowings()
    {
        return $this->hasMany(Borrowing::class);
    }

    public function isAvailable()
    {
        $borrowed = $this->borrowings()
            ->whereIn('status', ['borrowed', 'overdue', 'pending'])
            ->count();
        return $this->stock > $borrowed;
    }

    public function availableStock()
    {
        $borrowed = $this->borrowings()
            ->whereIn('status', ['borrowed', 'overdue', 'pending'])
            ->count();
        return $this->stock - $borrowed;
    }
}