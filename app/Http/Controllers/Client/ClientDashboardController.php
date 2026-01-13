<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClientDashboardController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::where('stock', '>', 0);

        if ($request->has('search') && $request->search) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->search . '%');
        }

        $products = $query->latest()->paginate(12);
        $cartItems = auth()->user()->cartItems()->with('product')->get();

        return Inertia::render('Client/Dashboard', [
            'products' => $products,
            'cartItems' => $cartItems,
            'filters' => $request->only(['search']),
        ]);
    }
}
