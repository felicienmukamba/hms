<?php

namespace App\Services;

use App\Models\Room;
use App\Models\Booking;
use Illuminate\Support\Facades\URL;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class QRCodeService
{
    /**
     * Generate QR code for room service ordering
     *
     * @param Room $room
     * @return string Base64 encoded QR code image
     */
    public function generateRoomQRCode(Room $room): string
    {
        // Generate signed URL valid for 24 hours
        $url = URL::temporarySignedRoute(
            'public.menu',
            now()->addDay(),
            ['room' => $room->id, 'token' => $room->qr_code_token]
        );

        // Generate QR code as PNG
        $qrCode = QrCode::format('png')
            ->size(300)
            ->margin(1)
            ->errorCorrection('M')
            ->generate($url);

        return 'data:image/png;base64,' . base64_encode($qrCode);
    }

    /**
     * Regenerate QR code tokens for all rooms
     * This should be run as a daily cron job for security
     *
     * @return int Number of rooms updated
     */
    public function regenerateAllTokens(): int
    {
        $count = 0;

        Room::chunk(100, function ($rooms) use (&$count) {
            foreach ($rooms as $room) {
                $room->regenerateQRToken();
                $count++;
            }
        });

        return $count;
    }

    /**
     * Validate QR code access and return active booking
     *
     * @param Room $room
     * @param string $token
     * @return Booking|null
     */
    public function validateRoomAccess(Room $room, string $token): ?Booking
    {
        // Verify token matches
        if ($room->qr_code_token !== $token) {
            return null;
        }

        // Find active booking for this room
        return Booking::where('room_id', $room->id)
            ->where('status', 'checked_in')
            ->whereDate('check_in_date', '<=', now())
            ->whereDate('check_out_date', '>=', now())
            ->first();
    }

    /**
     * Check if QR code needs regeneration (older than 24 hours)
     *
     * @param Room $room
     * @return bool
     */
    public function needsRegeneration(Room $room): bool
    {
        if (!$room->qr_code_generated_at) {
            return true;
        }

        return $room->qr_code_generated_at->addDay()->isPast();
    }

    /**
     * Generate all QR codes as downloadable PDF
     * Useful for printing and placing in rooms
     *
     * @return string PDF file path
     */
    public function generateQRCodesPDF(): string
    {
        // This would require a PDF library like DomPDF or TCPDF
        // For now, return placeholder
        return storage_path('app/qr-codes-placeholder.pdf');
    }
}
