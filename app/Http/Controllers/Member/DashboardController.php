<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Borrowing;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $activeBorrowings = Borrowing::with('book')
            ->where('user_id', auth()->id())
            ->whereIn('status', ['pending', 'borrowed', 'overdue'])
            ->get()
            ->map(function($b) {
                return [
                    'id' => $b->id,
                    'book_title' => $b->book->title,
                    'book_cover' => $b->book->cover,
                    'borrow_date' => $b->borrow_date->format('d M Y'),
                    'due_date' => $b->due_date->format('d M Y'),
                    'status' => $b->status,
                    'is_overdue' => $b->due_date < now(),
                    'fine_amount' => $b->fine_amount,
                ];
            });

        $historyCount = Borrowing::where('user_id', auth()->id())->count();

        return Inertia::render('Member/Dashboard', compact('activeBorrowings', 'historyCount'));
    }
}