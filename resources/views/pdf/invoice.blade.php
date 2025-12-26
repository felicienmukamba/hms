<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Recu LuxHMS</title>
    <style>
        body { font-family: 'Helvetica', sans-serif; color: #333; line-height: 1.6; }
        .header { text-align: center; border-bottom: 2px solid #primary; padding-bottom: 20px; }
        .hotel-name { font-size: 28px; font-weight: bold; color: #000; }
        .invoice-details { margin: 20px 0; display: flex; justify-content: space-between; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th { background: #f8f9fa; border: 1px solid #dee2e6; padding: 12px; text-align: left; }
        td { border: 1px solid #dee2e6; padding: 12px; }
        .total { text-align: right; font-size: 20px; font-weight: bold; margin-top: 30px; }
        .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #777; }
    </style>
</head>
<body>
    <div className="header">
        <div className="hotel-name">LUXHMS - EXCELLENCE</div>
        <p>Facture / Reçu Officiel</p>
    </div>

    <div className="invoice-details">
        <div>
            <strong>Client:</strong> {{ $booking->client->first_name ?? $booking->client->company_name }} {{ $booking->client->last_name ?? '' }}<br>
            <strong>Chambre:</strong> {{ $booking->room->room_number }} ({{ $booking->room->type->name }})<br>
            <strong>Séjour:</strong> {{ $booking->check_in_date->format('d/m/Y') }} au {{ $booking->check_out_date->format('d/m/Y') }}
        </div>
        <div style="text-align: right;">
            <strong>Ref:</strong> {{ $booking->booking_number }}<br>
            <strong>Date:</strong> {{ $date }}
        </div>
    </div>

    <table>
        <thead>
            <tr>
                <th>Description</th>
                <th>Détails</th>
                <th>Montant</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Hébergement</td>
                <td>{{ $booking->check_in_date->diffInDays($booking->check_out_date) }} nuits x ${{ number_format($booking->room_rate, 2) }}</td>
                <td>${{ number_format($booking->room_rate * $booking->check_in_date->diffInDays($booking->check_out_date), 2) }}</td>
            </tr>
            @foreach($booking->orders as $order)
                @foreach($order->items as $item)
                <tr>
                    <td>Service: {{ $item->menuItem->name_translations['fr'] }}</td>
                    <td>Qty: {{ $item->quantity }} x ${{ number_format($item->unit_price, 2) }}</td>
                    <td>${{ number_format($item->subtotal, 2) }}</td>
                </tr>
                @endforeach
            @endforeach
        </tbody>
    </table>

    <div className="total">
        Total: ${{ number_format($booking->total_amount, 2) }}
    </div>

    <div className="footer">
        Merci pour votre confiance. En cas de questions, contactez notre support à hello@luxhms.com
    </div>
</body>
</html>
