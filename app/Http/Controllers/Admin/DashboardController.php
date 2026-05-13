<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\User;
use App\Models\Borrowing;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalFines = (float) Borrowing::where('status', 'returned')->sum('fine_amount');
        
        $stats = [
            'totalBooks' => Book::count(),
            'totalMembers' => User::where('role', 'member')->count(),
            'activeBorrowings' => Borrowing::whereIn('status', ['borrowed', 'overdue'])->count(),
            'totalFines' => $totalFines,
            'overdueBooks' => Borrowing::where('status', 'overdue')->count(),
            'todayReturns' => Borrowing::whereDate('return_date', today())->count(),
            'recentBorrowings' => Borrowing::with(['user', 'book'])
                ->latest()
                ->take(10)
                ->get()
                ->map(function ($b) {
                    return [
                        'id' => $b->id,
                        'user_name' => $b->user ? $b->user->name : 'Unknown',
                        'book_title' => $b->book ? $b->book->title : 'Unknown',
                        'borrow_date' => $b->borrow_date ? $b->borrow_date->format('d M Y') : '-',
                        'due_date' => $b->due_date ? $b->due_date->format('d M Y') : '-',
                        'status' => $b->status,
                        'fine_amount' => (float) $b->fine_amount,
                    ];
                }),
        ];

        return Inertia::render('Admin/Dashboard', compact('stats'));
    }
}