<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class LocaleController extends Controller
{
    public function setLocale(Request $request)
    {
        $request->validate([
            'locale' => 'required|in:en,fr,sw',
        ]);

        $locale = $request->input('locale');

        if ($request->user()) {
            $request->user()->update(['locale' => $locale]);
        }

        Session::put('locale', $locale);

        return back();
    }
}
