<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

use App\Http\Requests\GuestRequest;

class GuestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Guest::query();

        if ($request->search) {
            $query->where('first_name', 'like', "%{$request->search}%")
                  ->orWhere('last_name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%")
                  ->orWhere('phone', 'like', "%{$request->search}%");
        }

        return Inertia::render('Guests/Index', [
            'guests' => $query->latest()->paginate(10)->withQueryString(),
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Guests/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(GuestRequest $request)
    {
        Guest::create($request->validated());

        return Redirect::route('guests.index')->with('success', 'Client créé avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Guest $guest)
    {
        return Inertia::render('Guests/Show', [
            'guest' => $guest->load('bookings'),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Guest $guest)
    {
        return Inertia::render('Guests/Edit', [
            'guest' => $guest,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(GuestRequest $request, Guest $guest)
    {
        $guest->update($request->validated());

        return Redirect::route('guests.index')->with('success', 'Informations du client mises à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Guest $guest)
    {
        if ($guest->bookings()->count() > 0) {
            return Redirect::back()->with('error', 'Impossible de supprimer un client ayant déjà des réservations.');
        }

        $guest->delete();

        return Redirect::back()->with('success', 'Client supprimé.');
    }
}
