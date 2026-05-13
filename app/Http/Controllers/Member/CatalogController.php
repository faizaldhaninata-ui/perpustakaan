<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Category;
use Inertia\Inertia;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    public function index(Request $request)
    {
        $query = Book::with('category')->where('stock', '>', 0);

        if ($request->search) {
            $query->where('title', 'like', "%{$request->search}%")
                  ->orWhere('author', 'like', "%{$request->search}%");
        }

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        $books = $query->latest()->paginate(12);
        $categories = Category::all();

        return Inertia::render('Member/Catalog/Index', compact('books', 'categories'));
    }

    public function show(Book $book)
    {
        $book->load('category');
        $book->available_stock = $book->availableStock();

        return Inertia::render('Member/Catalog/Show', compact('book'));
    }
}