<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Room;
use App\Models\RoomType;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class PublicBookingController extends Controller
{
    public function search(Request $request)
    {
        $request->validate([
            'check_in' => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
            'guests' => 'required|integer|min:1',
        ]);

        $checkIn = $request->check_in;
        $checkOut = $request->check_out;

        // Find rooms with overlapping bookings
        $reservedRoomIds = Booking::where(function ($query) use ($checkIn, $checkOut) {
            $query->whereBetween('check_in', [$checkIn, $checkOut])
                  ->orWhereBetween('check_out', [$checkIn, $checkOut])
                  ->orWhere(function ($q) use ($checkIn, $checkOut) {
                      $q->where('check_in', '<=', $checkIn)
                        ->where('check_out', '>=', $checkOut);
                  });
        })->whereIn('status', ['confirmed', 'checked_in'])
          ->pluck('room_id');

        // Available rooms grouped by type
        $availableRoomTypes = RoomType::with(['rooms' => function ($query) use ($reservedRoomIds) {
            $query->whereNotIn('id', $reservedRoomIds)->where('status', 'available');
        }])->get()->map(function ($type) {
            $type->available_count = $type->rooms->count();
            return $type;
        })->filter(function ($type) {
            return $type->available_count > 0;
        });

        return Inertia::render('Public/Booking/Search', [
            'room_types' => $availableRoomTypes->values(),
            'search_params' => $request->only(['check_in', 'check_out', 'guests']),
        ]);
    }

    public function showDetails(RoomType $roomType, Request $request)
    {
        return Inertia::render('Public/Booking/Details', [
            'room_type' => $roomType,
            'search_params' => $request->only(['check_in', 'check_out', 'guests']),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'room_type_id' => 'required|exists:room_types,id',
            'check_in' => 'required|date',
            'check_out' => 'required|date',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
        ]);

        // 1. Create or find user/client
        $user = User::where('email', $request->email)->first();
        if (!$user) {
            $user = User::create([
                'name' => $request->first_name . ' ' . $request->last_name,
                'email' => $request->email,
                'password' => Hash::make(Str::random(12)), // Random password, they can reset it
                'role' => 'client',
            ]);
        }

        // 2. Find an available room of this type
        $reservedRoomIds = Booking::where(function ($query) use ($request) {
            $query->whereBetween('check_in', [$request->check_in, $request->check_out])
                  ->orWhereBetween('check_out', [$request->check_in, $request->check_out]);
        })->pluck('room_id');

        $room = Room::where('room_type_id', $request->room_type_id)
                    ->whereNotIn('id', $reservedRoomIds)
                    ->where('status', 'available')
                    ->first();

        if (!$room) {
            return back()->with('error', 'Désolé, cette chambre vient d\'être réservée.');
        }

        // 3. Create Booking
        $booking = Booking::create([
            'booking_number' => 'RES-' . strtoupper(Str::random(8)),
            'client_id' => $user->id,
            'room_id' => $room->id,
            'check_in' => $request->check_in,
            'check_out' => $request->check_out,
            'status' => 'pending_payment',
            'total_amount' => 0, // Will calculate below
        ]);

        $booking->total_amount = $booking->calculateTotal();
        $booking->save();

        return redirect()->route('public.booking.payment', $booking);
    }

    public function payment(Booking $booking)
    {
        return Inertia::render('Public/Booking/Payment', [
            'booking' => $booking->load(['room.roomType', 'client']),
        ]);
    }

    public function confirmPayment(Booking $booking)
    {
        // Simulate payment logic here
        $booking->update(['status' => 'confirmed']);
        
        return redirect()->route('public.booking.success', $booking);
    }

    public function success(Booking $booking)
    {
        return Inertia::render('Public/Booking/Success', [
            'booking' => $booking->load(['room.roomType']),
        ]);
    }
}
