<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Borrowing;
use Inertia\Inertia;

class BorrowingController extends Controller
{
    public function store(Book $book)
    {
        $active = Borrowing::where('user_id', auth()->id())
            ->whereIn('status', ['pending', 'borrowed', 'overdue'])
            ->count();

        if ($active >= 3) {
            return back()->with('error', 'Maksimal 3 peminjaman aktif');
        }

        if (!$book->isAvailable()) {
            return back()->with('error', 'Buku tidak tersedia');
        }

        Borrowing::create([
            'user_id' => auth()->id(),
            'book_id' => $book->id,
            'borrow_date' => now(),
            'due_date' => now()->addDays(7),
            'status' => 'borrowed',
        ]);

        return redirect()->route('member.borrowing.history')->with('success', 'Buku berhasil dipinjam');
    }

    public function history()
    {
        $borrowings = Borrowing::with('book')
            ->where('user_id', auth()->id())
            ->latest()
            ->get()
            ->map(function($b) {
                return [
                    'id' => $b->id,
                    'book_title' => $b->book->title,
                    'book_cover' => $b->book->cover,
                    'borrow_date' => $b->borrow_date->format('d M Y'),
                    'due_date' => $b->due_date->format('d M Y'),
                    'return_date' => $b->return_date?->format('d M Y'),
                    'status' => $b->status,
                    'fine_amount' => $b->fine_amount,
                ];
            });

        return Inertia::render('Member/History', compact('borrowings'));
    }

    public function returnBook(Borrowing $borrowing)
    {
        if ($borrowing->user_id !== auth()->id()) {
            abort(403);
        }

        $borrowing->return_date = now();
        $borrowing->status = 'returned';
        $borrowing->fine_amount = $borrowing->calculateFine();
        $borrowing->save();

        return back()->with('success', 'Buku berhasil dikembalikan');
    }
}