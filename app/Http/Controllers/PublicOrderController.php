<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\MenuItem;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class PublicOrderController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'type' => 'required|in:room_service,restaurant',
            'room_id' => 'required_if:type,room_service|exists:rooms,id',
            'booking_id' => 'required_if:type,room_service|exists:bookings,id',
            'table_id' => 'required_if:type,restaurant|exists:restaurant_tables,id',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|exists:menu_items,id',
            'items.*.quantity' => 'required|integer|min:1',
            'special_instructions' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($request) {
            $order = Order::create([
                'order_number' => 'ORD-' . date('Ymd') . '-' . strtoupper(Str::random(6)),
                'type' => $request->type,
                'room_id' => $request->room_id,
                'booking_id' => $request->booking_id,
                'table_id' => $request->table_id,
                'status' => 'pending',
                'special_instructions' => $request->special_instructions,
                'subtotal' => 0,
                'tax' => 0,
                'total' => 0,
                'placed_at' => now(),
            ]);

            $subtotal = 0;
            foreach ($request->items as $itemData) {
                $menuItem = MenuItem::findOrFail($itemData['id']);
                $itemSubtotal = $menuItem->price * $itemData['quantity'];
                
                OrderItem::create([
                    'order_id' => $order->id,
                    'menu_item_id' => $menuItem->id,
                    'quantity' => $itemData['quantity'],
                    'unit_price' => $menuItem->price,
                    'subtotal' => $itemSubtotal,
                ]);

                $subtotal += $itemSubtotal;
            }

            $order->update([
                'subtotal' => $subtotal,
                'total' => $subtotal, // Assuming tax-inclusive for public menu
            ]);

            return response()->json([
                'message' => 'Commande reçue ! Nous la préparons avec soin.',
                'order' => $order->load('orderItems.menuItem'),
            ]);
        });
    }
}
