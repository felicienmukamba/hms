<?php

namespace App\Http\Controllers;

use App\Models\Room;
use App\Models\Booking;
use App\Services\MenuService;
use App\Services\QRCodeService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicMenuController extends Controller
{
    public function show(Room $room, string $token, MenuService $menuService, QRCodeService $qrCodeService)
    {
        $booking = $qrCodeService->validateRoomAccess($room, $token);

        if (!$booking) {
            return Inertia::render('Errors/PublicAccessDenied', [
                'message' => 'Lien expiré ou accès invalide. Veuillez contacter la réception.'
            ]);
        }

        return Inertia::render('PublicMenu', [
            'type' => 'room_service',
            'room' => $room,
            'booking' => $booking->load('client'),
            'menu' => $menuService->getMenuWithItems(),
        ]);
    }

    public function showTableMenu(string $token, MenuService $menuService)
    {
        $table = \App\Models\RestaurantTable::where('qr_token', $token)->firstOrFail();

        return Inertia::render('PublicMenu', [
            'type' => 'restaurant',
            'table' => $table,
            'menu' => $menuService->getMenuWithItems(),
        ]);
    }
}
