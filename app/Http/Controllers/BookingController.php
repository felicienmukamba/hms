<?php

namespace App\Http\Controllers;

use App\Http\Requests\BookingRequest;
use App\Models\Booking;
use App\Models\Room;
use App\Models\RoomType;
use App\Models\CorporatePartner;
use App\Models\Guest;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index()
    {
        return Inertia::render('Bookings/Index', [
            'bookings' => Booking::with(['client', 'room.roomType'])->latest()->paginate(10),
        ]);
    }

    public function show(Booking $booking)
    {
        return Inertia::render('Bookings/Show', [
            'booking' => $booking->load(['client', 'room.roomType', 'orders']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Bookings/Create', [
            'room_types' => RoomType::all(),
            'rooms' => Room::with('roomType')->where('status', 'available')->get(),
            'guests' => Guest::all(),
            'partners' => CorporatePartner::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(BookingRequest $request)
    {
        $booking = Booking::create($request->validated() + [
            'status' => 'confirmed',
            'created_by' => auth()->id(),
            'total_amount' => 0,
        ]);

        $booking->total_amount = $booking->calculateTotal();
        $booking->save();

        return redirect()->route('bookings.index')->with('success', 'Réservation créée avec succès.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Booking $booking)
    {
        return Inertia::render('Bookings/Edit', [
            'booking' => $booking->load(['client', 'room']),
            'rooms' => Room::with('roomType')->get(),
            'partners' => CorporatePartner::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(BookingRequest $request, Booking $booking)
    {
        $booking->update($request->validated());
        $booking->total_amount = $booking->calculateTotal();
        $booking->save();

        return redirect()->route('bookings.index')->with('success', 'Réservation mise à jour.');
    }

    /**
     * Handle room check-in.
     */
    public function checkIn(Booking $booking, \App\Services\RoomService $roomService)
    {
        if ($booking->status !== 'confirmed') {
            return back()->with('error', 'Seules les réservations confirmées peuvent être enregistrées.');
        }

        $booking->update([
            'status' => 'checked_in',
            'actual_check_in' => now()
        ]);

        $roomService->markAsOccupied($booking->room_id);

        return back()->with('success', 'Client enregistré avec succès. La chambre est maintenant OCCUPÉE.');
    }

    /**
     * Handle room check-out.
     */
    public function checkOut(Booking $booking, \App\Services\RoomService $roomService, \App\Services\InvoiceService $invoiceService)
    {
        if ($booking->status !== 'checked_in') {
            return back()->with('error', 'Le client doit être enregistré pour pouvoir effectuer le check-out.');
        }

        $booking->update([
            'status' => 'checked_out',
            'actual_check_out' => now()
        ]);

        $booking->updateExtras(); // Ensure totals are fresh

        $roomService->setStatus($booking->room_id, 'cleaning');

        // If B2B, generate invoice
        if ($booking->isCorporate()) {
            $invoiceService->createCorporateInvoice($booking);
        }

        return back()->with('success', 'Check-out terminé. La chambre est en cours de NETTOYAGE.');
    }

    /**
     * Download PDF Receipt/Invoice.
     */
    public function downloadReceipt(Booking $booking, \App\Services\InvoiceService $invoiceService)
    {
        $pdf = $invoiceService->generateBookingPDF($booking);
        return $pdf->download("Recu_{$booking->booking_number}.pdf");
    }
}
