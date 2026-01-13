<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    // Mostrar siempre el login por defecto en la raíz (render Inertia login para evitar redirección)
    return Inertia::render('Auth/Login', [
        'canResetPassword' => Route::has('password.request'),
        'status' => session('status'),
    ]);
});

Route::get('/dashboard', [App\Http\Controllers\DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

// Google OAuth
Route::get('auth/google', [App\Http\Controllers\Auth\GoogleController::class, 'redirect'])->name('google.redirect');
Route::get('auth/google/callback', [App\Http\Controllers\Auth\GoogleController::class, 'callback'])->name('google.callback');

// Admin dashboard & CRUD
Route::middleware(['auth','admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', [App\Http\Controllers\Admin\ProductController::class, 'index'])->name('dashboard');
    Route::resource('products', App\Http\Controllers\Admin\ProductController::class);
});

// Client dashboard & shop
Route::middleware(['auth','client'])->prefix('client')->name('client.')->group(function () {
    Route::get('dashboard', [App\Http\Controllers\Client\ClientController::class, 'index'])->name('dashboard');
    Route::get('shop', [App\Http\Controllers\Client\ClientController::class, 'shop'])->name('shop');
    Route::post('cart/add/{product}', [App\Http\Controllers\Client\CartController::class, 'add'])->name('cart.add');
    Route::get('cart', [App\Http\Controllers\Client\CartController::class, 'index'])->name('cart.index');
    Route::patch('cart/{cart}', [App\Http\Controllers\Client\CartController::class, 'update'])->name('cart.update');
    Route::delete('cart/{cart}', [App\Http\Controllers\Client\CartController::class, 'destroy'])->name('cart.destroy');
    Route::get('checkout', [App\Http\Controllers\Client\CheckoutController::class, 'show'])->name('checkout.show');
    Route::post('checkout', [App\Http\Controllers\Client\CheckoutController::class, 'process'])->name('checkout.process');
});
