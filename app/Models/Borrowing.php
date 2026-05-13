<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Borrowing extends Model
{
    protected $fillable = [
        'user_id', 'book_id', 'borrow_date', 'due_date', 
        'return_date', 'status', 'fine_amount', 'notes'
    ];

    protected $casts = [
        'borrow_date' => 'date',
        'due_date' => 'date',
        'return_date' => 'date',
        'fine_amount' => 'decimal:2',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function book()
    {
        return $this->belongsTo(Book::class);
    }

    // Hitung denda positif
    public function calculateFine(): float
{
    if (!$this->return_date) {
        return 0;
    }
    
    if ($this->return_date->gt($this->due_date)) {
        $daysLate = $this->due_date->diffInDays($this->return_date);
        $finePerDay = (float) Setting::get('fine_per_day', 2000);
        return $daysLate * $finePerDay;
    }
    
    return 0;
}

    // Auto-update status & denda saat save
    protected static function booted()
    {
        static::saving(function (Borrowing $borrowing) {
            // Jika ada return_date, hitung denda
            if ($borrowing->return_date) {
                $borrowing->fine_amount = $borrowing->calculateFine();
                
                // Update status
                if ($borrowing->return_date->gt($borrowing->due_date)) {
                    $borrowing->status = 'returned'; // Tetap returned meski telat
                } else {
                    $borrowing->status = 'returned';
                }
            }
            
            // Jika lewat due_date dan belum return, status overdue
            if (!$borrowing->return_date && $borrowing->due_date->lt(now()) && $borrowing->status === 'borrowed') {
                $borrowing->status = 'overdue';
            }
        });
    }
    
    // Scope untuk summary
    public function scopeFineSummary($query)
    {
        return $query->where('status', 'returned')->sum('fine_amount');
    }
}