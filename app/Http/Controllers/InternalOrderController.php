<?php

namespace App\Http\Controllers;

use App\Models\InternalOrder;
use App\Models\InventoryItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InternalOrderController extends Controller
{
    public function index()
    {
        return Inertia::render('Inventory/InternalOrders', [
            'orders' => InternalOrder::with(['requestedBy', 'items.inventoryItem'])->latest()->paginate(10),
            'inventory_items' => InventoryItem::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_type' => 'required|in:room_supply,restock',
            'room_id' => 'required_if:order_type,room_supply|nullable|exists:rooms,id',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|exists:inventory_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'notes' => 'nullable|string',
        ]);

        $order = InternalOrder::create([
            'order_number' => 'IO-' . now()->format('Ymd') . '-' . substr(uniqid(), -4),
            'order_type' => $validated['order_type'],
            'room_id' => $validated['room_id'] ?? null,
            'requested_by' => auth()->id(),
            'status' => 'pending',
            'notes' => $validated['notes'],
        ]);

        foreach ($validated['items'] as $item) {
            $order->items()->create([
                'inventory_item_id' => $item['id'],
                'quantity_requested' => $item['quantity'],
            ]);
        }

        return redirect()->back()->with('success', 'Commande interne créée avec succès.');
    }

    public function fulfill(InternalOrder $order)
    {
        $order->update([
            'status' => 'fulfilled',
            'fulfilled_at' => now(),
            'fulfilled_by' => auth()->id(),
        ]);

        // Logic to decrease inventory could go here
        foreach ($order->items as $item) {
            $item->inventoryItem->decrement('quantity_in_stock', $item->quantity_requested);
        }

        return back()->with('success', 'Commande honorée et stock mis à jour.');
    }
}
