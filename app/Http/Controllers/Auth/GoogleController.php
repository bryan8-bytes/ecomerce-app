<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;

class GoogleController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback()
    {
        try {
            $googleUser = Socialite::driver('google')->user();
            
            $user = User::firstOrCreate(
                ['email' => $googleUser->getEmail()],
                [
                    'name' => $googleUser->getName(),
                    'password' => bcrypt(uniqid()),
                    'role' => 'client',
                    'email_verified_at' => now(),
                ]
            );

            Auth::login($user, remember: true);

            return redirect()->route('client.dashboard');
        } catch (\Exception $e) {
            return redirect()->route('login')->withErrors(['error' => 'Error al autenticar con Google']);
        }
    }
}
