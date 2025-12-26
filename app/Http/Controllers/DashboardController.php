<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Room;
use App\Models\Guest;
use App\Models\Order;
use App\Models\Payment; // Added for today_revenue
use App\Models\InventoryItem; // Added for low stock items
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'active_bookings' => Booking::where('status', 'checked_in')->count(),
                'available_rooms' => Room::where('status', 'available')->count(),
                'pending_orders' => Order::where('status', 'pending')->count(),
                'today_revenue' => Payment::whereDate('paid_at', today())->sum('amount'),
                'low_stock_count' => InventoryItem::whereColumn('quantity_in_stock', '<=', 'minimum_stock_level')->count(),
            ],
            'recent_bookings' => Booking::with(['client', 'room'])->latest()->take(5)->get(),
            'low_stock_items' => InventoryItem::whereColumn('quantity_in_stock', '<=', 'minimum_stock_level')->take(5)->get(),
        ]);
    }
}
