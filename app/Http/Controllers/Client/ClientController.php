<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Cart;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClientController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('Client/Dashboard', [
            'auth' => auth()->user(),
        ]);
    }

    public function shop(Request $request)
    {
        $search = $request->get('search');

        $products = Product::query()
            ->when($search, fn($q) => $q->where('name', 'like', "%{$search}%"))
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Client/Shop', [
            'products' => $products,
            'filters' => ['search' => $search],
        ]);
    }
}
