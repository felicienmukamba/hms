<?php

namespace App\Http\Controllers;

use App\Models\Room;
use App\Models\RoomType;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

use App\Http\Requests\RoomRequest;

class RoomController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Rooms/Index', [
            'rooms' => Room::with('roomType')->latest()->paginate(15),
            'roomTypes' => RoomType::all(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Rooms/Create', [
            'roomTypes' => RoomType::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(RoomRequest $request)
    {
        Room::create($request->validated());

        return Redirect::route('rooms.index')->with('success', 'Chambre ajoutée avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Room $room)
    {
        return Inertia::render('Rooms/Show', [
            'room' => $room->load(['roomType', 'bookings.client']),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Room $room)
    {
        return Inertia::render('Rooms/Edit', [
            'room' => $room,
            'roomTypes' => RoomType::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(RoomRequest $request, Room $room)
    {
        $room->update($request->validated());

        return Redirect::route('rooms.index')->with('success', 'Chambre mise à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Room $room)
    {
        // Prevent deletion if room has active bookings? 
        // For now, soft delete via model trait handles it.
        $room->delete();

        return Redirect::back()->with('success', 'Chambre supprimée.');
    }
}
