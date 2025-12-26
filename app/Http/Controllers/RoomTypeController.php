<?php

namespace App\Http\Controllers;

use App\Models\RoomType;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

use App\Http\Requests\RoomTypeRequest;

class RoomTypeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('RoomTypes/Index', [
            'roomTypes' => RoomType::withCount('rooms')->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('RoomTypes/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RoomTypeRequest $request)
    {
        RoomType::create($request->validated());

        return Redirect::route('room-types.index')->with('success', 'Type de chambre créé avec succès.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(RoomType $roomType)
    {
        return Inertia::render('RoomTypes/Edit', [
            'roomType' => $roomType,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RoomTypeRequest $request, RoomType $roomType)
    {
        $roomType->update($request->validated());

        return Redirect::route('room-types.index')->with('success', 'Type de chambre mis à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(RoomType $roomType)
    {
        if ($roomType->rooms()->count() > 0) {
            return Redirect::back()->with('error', 'Impossible de supprimer un type de chambre qui contient des chambres.');
        }

        $roomType->delete();

        return Redirect::back()->with('success', 'Type de chambre supprimé.');
    }
}
