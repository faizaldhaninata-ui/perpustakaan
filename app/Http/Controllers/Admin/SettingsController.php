<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function index()
    {
        $settings = [
            'fine_per_day' => Setting::get('fine_per_day', '2000'),
            'max_borrow_days' => Setting::get('max_borrow_days', '7'),
            'max_books' => Setting::get('max_books', '3'),
        ];

        return Inertia::render('Admin/Settings/Index', compact('settings'));
    }

    public function update(Request $request)
    {
        $request->validate([
            'fine_per_day' => 'required|numeric|min:0',
            'max_borrow_days' => 'required|integer|min:1',
            'max_books' => 'required|integer|min:1',
        ]);

        Setting::set('fine_per_day', $request->fine_per_day);
        Setting::set('max_borrow_days', $request->max_borrow_days);
        Setting::set('max_books', $request->max_books);

        return back()->with('success', 'Pengaturan berhasil disimpan');
    }
}