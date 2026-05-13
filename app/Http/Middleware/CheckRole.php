<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CheckRole
{
    public function handle(Request $request, Closure $next, string $role)
    {
        if (!$request->user() || $request->user()->role !== $role) {
            if ($request->user() && $request->user()->role === 'admin') {
                return redirect()->route('admin.dashboard');
            }
            if ($request->user() && $request->user()->role === 'member') {
                return redirect()->route('member.dashboard');
            }
            return redirect()->route('login');
        }

        return $next($request);
    }
}