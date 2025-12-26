<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class LocaleController extends Controller
{
    public function update(Request $request)
    {
        $request->validate([
            'locale' => 'required|in:en,fr,sw',
        ]);

        Session::put('locale', $request->locale);
        app()->setLocale($request->locale);

        // If user is logged in, save it to their profile
        if (auth()->check()) {
            auth()->user()->update(['locale' => $request->locale]);
        }

        return back();
    }
}
