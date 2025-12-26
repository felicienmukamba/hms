<?php

namespace App\Services\Payment;

use App\Models\Payment;
use App\Models\Booking;
use Illuminate\Support\Facades\Log;

class PaymentService
{
    private array $gateways;

    public function __construct(
        StripeGateway $stripe,
        MaishaPayGateway $maishaPay
    ) {
        $this->gateways = [
            'stripe' => $stripe,
            'mobile_money_maishapay' => $maishaPay,
        ];
    }

    /**
     * Process a payment for a booking
     *
     * @param Booking $booking
     * @param array $paymentData
     * @return Payment
     */
    public function processPayment(Booking $booking, array $paymentData): Payment
    {
        $payment = Payment::create([
            'booking_id' => $booking->id,
            'amount' => $paymentData['amount'],
            'payment_method' => $paymentData['method'],
            'status' => 'pending',
            'processed_by' => auth()->id(),
        ]);

        // If using a gateway (Stripe or MaishaPay), initiate transaction
        if (isset($this->gateways[$paymentData['method']])) {
            $gateway = $this->gateways[$paymentData['method']];
            
            $result = $gateway->initiate([
                'amount' => $paymentData['amount'],
                'currency' => $paymentData['currency'] ?? 'USD',
                'phone' => $paymentData['phone'] ?? null,
                'reference' => $payment->payment_number,
            ]);

            $payment->update([
                'transaction_reference' => $result['transaction_reference'] ?? null,
                'gateway_response' => $result['data'] ?? null,
                'status' => $result['success'] ? 'pending' : 'failed',
            ]);

            Log::info('Payment Gateway Response', [
                'payment_id' => $payment->id,
                'gateway' => $paymentData['method'],
                'success' => $result['success'],
            ]);
        }

        // For cash/card, mark as completed immediately
        if (in_array($paymentData['method'], ['cash', 'card'])) {
            $payment->update([
                'status' => 'completed',
                'paid_at' => now(),
            ]);
        }

        return $payment->fresh();
    }

    /**
     * Verify payment status with gateway
     *
     * @param Payment $payment
     * @return array
     */
    public function verifyPayment(Payment $payment): array
    {
        if (!isset($this->gateways[$payment->payment_method])) {
            return [
                'success' => false,
                'message' => 'Payment method does not support verification',
            ];
        }

        $gateway = $this->gateways[$payment->payment_method];
        $result = $gateway->verify($payment->transaction_reference);

        // Update payment status based on verification
        if ($result['success'] && $result['status'] === 'completed') {
            $payment->update([
                'status' => 'completed',
                'paid_at' => now(),
                'gateway_response' => $result['data'] ?? null,
            ]);
        }

        return $result;
    }

    /**
     * Process refund for a payment
     *
     * @param Payment $payment
     * @param float|null $amount
     * @return array
     */
    public function refundPayment(Payment $payment, ?float $amount = null): array
    {
        if ($payment->status !== 'completed') {
            return [
                'success' => false,
                'message' => 'Only completed payments can be refunded',
            ];
        }

        $refundAmount = $amount ?? $payment->amount;

        if (!isset($this->gateways[$payment->payment_method])) {
            return [
                'success' => false,
                'message' => 'This payment method does not support refunds',
            ];
        }

        $gateway = $this->gateways[$payment->payment_method];
        $result = $gateway->refund($payment->transaction_reference, $refundAmount);

        if ($result['success']) {
            $payment->update([
                'status' => 'refunded',
                'notes' => ($payment->notes ?? '') . "\nRefunded: {$refundAmount} on " . now(),
            ]);
        }

        return $result;
    }
}
