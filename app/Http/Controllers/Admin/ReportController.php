<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Borrowing;
use App\Models\Book;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $query = Borrowing::with(['user', 'book']);

        if ($request->date_from) {
            $query->whereDate('borrow_date', '>=', $request->date_from);
        }
        if ($request->date_to) {
            $query->whereDate('borrow_date', '<=', $request->date_to);
        }
        if ($request->status) {
            $query->where('status', $request->status);
        }

        $borrowings = $query->latest()->paginate(20);

        // Query untuk summary
        $summaryQuery = Borrowing::query();
        if ($request->date_from) {
            $summaryQuery->whereDate('borrow_date', '>=', $request->date_from);
        }
        if ($request->date_to) {
            $summaryQuery->whereDate('borrow_date', '<=', $request->date_to);
        }

        $summary = [
            'totalBorrowings' => (clone $summaryQuery)->count(),
            'totalFines' => (float) (clone $summaryQuery)->where('status', 'returned')->sum('fine_amount'),
            'totalReturned' => (clone $summaryQuery)->where('status', 'returned')->count(),
            'totalActive' => (clone $summaryQuery)->whereIn('status', ['borrowed', 'overdue'])->count(),
            'collections' => Book::count() . ' buku, ' . User::where('role', 'member')->count() . ' member',
        ];

        return Inertia::render('Admin/Reports/Index', compact('borrowings', 'summary'));
    }

    public function exportPDF(Request $request)
    {
        $borrowings = Borrowing::with(['user', 'book'])
            ->when($request->date_from, fn($q) => $q->whereDate('borrow_date', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('borrow_date', '<=', $request->date_to))
            ->get();

        $pdf = Pdf::loadView('reports.borrowings', compact('borrowings'));
        return $pdf->download('laporan-peminjaman.pdf');
    }

    public function exportExcel(Request $request)
    {
        $borrowings = Borrowing::with(['user', 'book'])
            ->when($request->date_from, fn($q) => $q->whereDate('borrow_date', '>=', $request->date_from))
            ->when($request->date_to, fn($q) => $q->whereDate('borrow_date', '<=', $request->date_to))
            ->get();

        $csv = "ID,Member,Buku,Tgl Pinjam,Tgl Jatuh Tempo,Tgl Kembali,Status,Denda\n";
        foreach ($borrowings as $b) {
            $csv .= "{$b->id},{$b->user->name},{$b->book->title},{$b->borrow_date},{$b->due_date},{$b->return_date},{$b->status}," . (float) $b->fine_amount . "\n";
        }

        return response($csv, 200, [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="laporan-peminjaman.csv"',
        ]);
    }
}