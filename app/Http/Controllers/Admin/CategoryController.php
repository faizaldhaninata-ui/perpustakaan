<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::withCount('books')->get();
        return Inertia::render('Admin/Categories/Index', compact('categories'));
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|max:255|unique:categories']);
        
        Category::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name)
        ]);

        return redirect()->route('admin.categories.index')->with('success', 'Kategori berhasil ditambahkan');
    }

    public function update(Request $request, $category)
    {
        if (is_numeric($category)) {
            $category = Category::findOrFail($category);
        }
        
        $request->validate(['name' => 'required|string|max:255|unique:categories,name,' . $category->id]);
        
        $category->update([
            'name' => $request->name,
            'slug' => Str::slug($request->name)
        ]);

        return redirect()->route('admin.categories.index')->with('success', 'Kategori berhasil diupdate');
    }

    public function destroy($category)
    {
        if (is_numeric($category)) {
            $category = Category::findOrFail($category);
        }
        
        $category->delete();
        return redirect()->route('admin.categories.index')->with('success', 'Kategori berhasil dihapus');
    }

    // Handle POST dengan _method
    public function updateOrDelete(Request $request, $category)
    {
        if ($request->_method === 'DELETE') {
            return $this->destroy($category);
        }
        return $this->update($request, $category);
    }
}