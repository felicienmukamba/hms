<?php

namespace App\Services;

use App\Models\Room;
use App\Models\Booking;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;

class RoomService
{
    /**
     * Get available rooms for a specific type and date range.
     */
    public function getAvailableRooms(Carbon $startDate, Carbon $endDate, int $pax = null, int $roomTypeId = null): Collection
    {
        $query = Room::where('status', 'available');

        if ($roomTypeId) {
            $query->where('room_type_id', $roomTypeId);
        }

        if ($pax) {
            $query->whereHas('type', function ($q) use ($pax) {
                $q->where('capacity', '>=', $pax);
            });
        }

        // Exclude rooms with overlapping bookings
        $bookedRoomIds = Booking::where(function ($q) use ($startDate, $endDate) {
            $q->whereBetween('check_in_date', [$startDate, $endDate])
              ->orWhereBetween('check_out_date', [$startDate, $endDate])
              ->orWhere(function ($sub) use ($startDate, $endDate) {
                  $sub->where('check_in_date', '<=', $startDate)
                      ->where('check_out_date', '>=', $endDate);
              });
        })
        ->whereIn('status', ['pending', 'confirmed', 'checked_in'])
        ->pluck('room_id');

        return $query->whereNotIn('id', $bookedRoomIds)->with('type')->get();
    }

    /**
     * Mark room as occupied.
     */
    public function markAsOccupied(int $roomId): void
    {
        Room::where('id', $roomId)->update(['status' => 'occupied']);
    }

    /**
     * Mark room as available (usually after cleaning).
     */
    public function markAsAvailable(int $roomId): void
    {
        Room::where('id', $roomId)->update(['status' => 'available']);
    }

    /**
     * Mark room as cleaning/maintenance.
     */
    public function setStatus(int $roomId, string $status): void
    {
        Room::where('id', $roomId)->update(['status' => $status]);
    }
}
