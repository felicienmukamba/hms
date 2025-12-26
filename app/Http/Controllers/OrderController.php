<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'booking_id' => 'required|exists:bookings,id',
            'items' => 'required|array|min:1',
            'items.*.menu_item_id' => 'required|exists:menu_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'special_instructions' => 'nullable|string',
        ]);

        $booking = \App\Models\Booking::findOrFail($validated['booking_id']);

        $order = \App\Models\Order::create([
            'order_number' => 'ORD-' . now()->format('Ymd') . '-' . substr(uniqid(), -4),
            'booking_id' => $booking->id,
            'room_id' => $booking->room_id,
            'subtotal' => 0,
            'tax' => 0,
            'total' => 0,
            'status' => 'pending',
            'special_instructions' => $validated['special_instructions'],
            'placed_at' => now(),
        ]);

        $total = 0;
        foreach ($validated['items'] as $itemData) {
            $menuItem = \App\Models\MenuItem::find($itemData['menu_item_id']);
            $subtotal = $menuItem->price * $itemData['quantity'];
            
            $order->items()->create([
                'menu_item_id' => $menuItem->id,
                'quantity' => $itemData['quantity'],
                'unit_price' => $menuItem->price,
                'subtotal' => $subtotal,
            ]);

            // Inventory Deduction Logic
            if ($menuItem->inventory_item_id) {
                $inventoryItem = \App\Models\InventoryItem::find($menuItem->inventory_item_id);
                if ($inventoryItem) {
                    $inventoryItem->decrement('quantity_in_stock', $itemData['quantity']);
                    
                    // Simple Stock Alert Check (could be moved to an Event/Listener)
                    if ($inventoryItem->quantity_in_stock <= $inventoryItem->minimum_stock_level) {
                        \Illuminate\Support\Facades\Log::warning("Stock bas pour {$inventoryItem->name} : {$inventoryItem->quantity_in_stock} restant.");
                    }
                }
            }

            $total += $subtotal;
        }

        $order->update([
            'subtotal' => $total,
            'total' => $total,
        ]);

        // Sync with booking extras
        $booking->updateExtras();

        return redirect()->back()->with('success', 'Commande passée avec succès. Elle est ajoutée à la facture du client.');
    }

    public function updateStatus(\App\Models\Order $order, Request $request)
    {
        $request->validate(['status' => 'required|string']);
        $order->update(['status' => $request->status]);
        return back()->with('success', "Statut de la commande mis à jour : {$request->status}");
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
