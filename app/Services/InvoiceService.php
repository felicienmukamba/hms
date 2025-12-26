<?php

namespace App\Services;

use App\Models\Booking;
use App\Models\Invoice;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;

class InvoiceService
{
    /**
     * Generate a PDF for a booking (Guest Receipt or Corporate Invoice).
     */
    public function generateBookingPDF(Booking $booking)
    {
        $data = [
            'booking' => $booking->load(['client', 'room.type', 'payments', 'orders.items.menuItem']),
            'hotel_name' => config('app.name', 'LuxHMS'),
            'date' => now()->format('d/m/Y'),
        ];

        // Differentiate templates if needed, but for now use a generic one
        $pdf = Pdf::loadView('pdf.invoice', $data);

        return $pdf;
    }

    /**
     * Create a formal invoice for a corporate partner.
     */
    public function createCorporateInvoice(Booking $booking): Invoice
    {
        $partner = $booking->client;
        
        $invoice = Invoice::create([
            'invoice_number' => 'INV-' . now()->year . '-' . str_pad(Invoice::count() + 1, 4, '0', STR_PAD_LEFT),
            'corporate_partner_id' => $partner->id,
            'invoice_date' => now(),
            'due_date' => now()->addDays($partner->payment_terms_days),
            'subtotal' => $booking->total_amount,
            'tax_amount' => $booking->total_amount * 0.16, // Example 16% tax
            'total_amount' => $booking->total_amount * 1.16,
            'paid_amount' => 0,
            'balance' => $booking->total_amount * 1.16,
            'status' => 'sent'
        ]);

        $invoice->items()->create([
            'booking_id' => $booking->id,
            'description' => "Séjour du {$booking->check_in_date->format('d/m/Y')} au {$booking->check_out_date->format('d/m/Y')}",
            'amount' => $booking->total_amount
        ]);

        return $invoice;
    }
}
