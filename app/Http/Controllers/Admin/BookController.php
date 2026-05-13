<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Category;
use Inertia\Inertia;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $query = Book::with('category');

        if ($request->search) {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', "%{$request->search}%")
                  ->orWhere('author', 'like', "%{$request->search}%")
                  ->orWhere('isbn', 'like', "%{$request->search}%");
            });
        }

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        $books = $query->latest()->paginate(10);
        $categories = Category::all();

        return Inertia::render('Admin/Books/Index', [
            'books' => $books,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category_id'])
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'isbn' => 'required|string|unique:books',
            'category_id' => 'nullable|exists:categories,id',
            'stock' => 'required|integer|min:1',
            'cover' => 'nullable|image|max:2048',
            'description' => 'nullable|string',
            'publish_year' => 'nullable|integer',
            'publisher' => 'nullable|string|max:255',
        ]);

        if ($request->hasFile('cover')) {
            $data['cover'] = $request->file('cover')->store('covers', 'public');
        }

        Book::create($data);

        return redirect()->route('admin.books.index')->with('success', 'Buku berhasil ditambahkan');
    }

    public function show(Book $book)
    {
        return Inertia::render('Admin/Books/Show', ['book' => $book->load('category')]);
    }

    public function update(Request $request, Book $book)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'isbn' => 'required|string|unique:books,isbn,' . $book->id,
            'category_id' => 'nullable|exists:categories,id',
            'stock' => 'required|integer|min:1',
            'cover' => 'nullable|image|max:2048',
            'description' => 'nullable|string',
            'publish_year' => 'nullable|integer',
            'publisher' => 'nullable|string|max:255',
        ]);

        if ($request->hasFile('cover')) {
            $data['cover'] = $request->file('cover')->store('covers', 'public');
        }

        $book->update($data);

        return redirect()->route('admin.books.index')->with('success', 'Buku berhasil diupdate');
    }

    public function destroy(Book $book)
    {
        $book->delete();
        return redirect()->route('admin.books.index')->with('success', 'Buku berhasil dihapus');
    }

    // Method untuk handle POST dengan _method field
    public function updateOrDelete(Request $request, $book)
    {
        $bookModel = Book::findOrFail($book);
        
        if ($request->_method === 'DELETE') {
            $bookModel->delete();
            return redirect()->route('admin.books.index')->with('success', 'Buku berhasil dihapus');
        }
        
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'isbn' => 'required|string|unique:books,isbn,' . $bookModel->id,
            'category_id' => 'nullable|exists:categories,id',
            'stock' => 'required|integer|min:1',
            'cover' => 'nullable|image|max:2048',
            'description' => 'nullable|string',
            'publish_year' => 'nullable|integer',
            'publisher' => 'nullable|string|max:255',
        ]);

        if ($request->hasFile('cover')) {
            $data['cover'] = $request->file('cover')->store('covers', 'public');
        }

        $bookModel->update($data);

        return redirect()->route('admin.books.index')->with('success', 'Buku berhasil diupdate');
    }
}