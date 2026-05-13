<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\User;
use App\Models\Borrowing;
use Inertia\Inertia;
use Illuminate\Http\Request;

class CirculationController extends Controller
{
    public function index(Request $request)
    {
        $query = Borrowing::with(['user', 'book']);

        if ($request->status) {
            $query->where('status', $request->status);
        }

        if ($request->search) {
            $query->whereHas('user', function($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('member_id', 'like', "%{$request->search}%");
            })->orWhereHas('book', function($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%");
            });
        }

        $borrowings = $query->latest()->paginate(15);
        $stats = [
            'totalActive' => Borrowing::whereIn('status', ['borrowed', 'overdue'])->count(),
            'totalToday' => Borrowing::whereDate('borrow_date', today())->count(),
            'totalOverdue' => Borrowing::where('status', 'overdue')->count(),
        ];

        return Inertia::render('Admin/Circulation/Index', compact('borrowings', 'stats'));
    }

    public function borrowForm()
    {
        $members = User::where('role', 'member')->get(['id', 'name', 'member_id']);
        $books = Book::where('stock', '>', 0)->get(['id', 'title', 'isbn', 'stock']);
        return Inertia::render('Admin/Circulation/Borrow', compact('members', 'books'));
    }

    public function borrowStore(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'book_id' => 'required|exists:books,id',
            'borrow_date' => 'required|date',
            'due_date' => 'required|date|after:borrow_date',
        ]);

        Borrowing::create([
            'user_id' => $request->user_id,
            'book_id' => $request->book_id,
            'borrow_date' => $request->borrow_date,
            'due_date' => $request->due_date,
            'status' => 'borrowed',
        ]);

        return redirect()->route('admin.circulation.index')->with('success', 'Peminjaman berhasil dicatat');
    }

    public function returnBook(Borrowing $borrowing)
    {
        $borrowing->update([
            'return_date' => now(),
            'status' => 'returned',
            'fine_amount' => $borrowing->calculateFine(),
        ]);

        return redirect()->route('admin.circulation.index')->with('success', 'Buku berhasil dikembalikan');
    }

    public function extend(Borrowing $borrowing)
    {
        $borrowing->update([
            'due_date' => $borrowing->due_date->addDays(7),
        ]);

        return redirect()->route('admin.circulation.index')->with('success', 'Peminjaman diperpanjang 7 hari');
    }
}