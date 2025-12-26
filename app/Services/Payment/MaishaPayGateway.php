<?php

namespace App\Services\Payment;

use Illuminate\Support\Facades\Log;

/**
 * MaishaPay Payment Gateway Simulator
 * This simulates Mobile Money payments via MaishaPay
 */
class MaishaPayGateway implements PaymentGatewayInterface
{
    private string $apiUrl;
    private string $apiKey;
    private bool $simulateMode;

    public function __construct()
    {
        $this->apiUrl = config('payment.maishapay.api_url', 'https://api.maishapay.test');
        $this->apiKey = config('payment.maishapay.api_key', 'test_api_key');
        $this->simulateMode = config('payment.maishapay.simulate', true);
    }

    public function initiate(array $data): array
    {
        Log::info('MaishaPay Payment Initiation', $data);

        if ($this->simulateMode) {
            return $this->simulateInitiate($data);
        }

        // In production, make real HTTP request:
        // $response = Http::withHeaders([
        //     'Authorization' => 'Bearer ' . $this->apiKey,
        // ])->post($this->apiUrl . '/payments/initialize', [...]);

        return [
            'success' => false,
            'message' => 'Real MaishaPay integration not configured',
        ];
    }

    public function verify(string $transactionReference): array
    {
        Log::info('MaishaPay Payment Verification', ['ref' => $transactionReference]);

        if ($this->simulateMode) {
            return $this->simulateVerify($transactionReference);
        }

        return [
            'success' => false,
            'message' => 'Real MaishaPay integration not configured',
        ];
    }

    public function refund(string $transactionReference, float $amount): array
    {
        Log::info('MaishaPay Refund Request', [
            'ref' => $transactionReference,
            'amount' => $amount
        ]);

        if ($this->simulateMode) {
            return $this->simulateRefund($transactionReference, $amount);
        }

        return [
            'success' => false,
            'message' => 'Real MaishaPay integration not configured',
        ];
    }

    /**
     * Simulate payment initiation
     */
    private function simulateInitiate(array $data): array
    {
        // Validate phone number format (simplified)
        if (empty($data['phone'])) {
            return [
                'success' => false,
                'message' => 'Phone number is required for mobile money',
                'data' => ['error_code' => 'invalid_phone'],
            ];
        }

        // Simulate 90% success rate (mobile money has slightly lower success rate)
        $success = rand(1, 100) <= 90;

        if (!$success) {
            $errors = [
                'insufficient_balance' => 'Customer has insufficient mobile money balance',
                'network_timeout' => 'Mobile network timeout',
                'invalid_pin' => 'Customer entered wrong PIN',
                'transaction_cancelled' => 'Customer cancelled the transaction',
            ];

            $errorKey = array_rand($errors);

            return [
                'success' => false,
                'message' => $errors[$errorKey],
                'data' => [
                    'error_code' => $errorKey,
                    'phone' => $data['phone'],
                ],
            ];
        }

        $transactionId = 'MP' . strtoupper(uniqid()) . rand(100, 999);

        return [
            'success' => true,
            'transaction_reference' => $transactionId,
            'status' => 'pending',
            'data' => [
                'transaction_id' => $transactionId,
                'amount' => $data['amount'],
                'currency' => $data['currency'] ?? 'USD',
                'phone' => $data['phone'],
                'status' => 'pending',
                'message' => 'USSD push sent to customer. Awaiting confirmation.',
                'reference' => $data['reference'] ?? null,
                'initiated_at' => now()->toIso8601String(),
                'simulator' => true,
            ],
            'message' => 'Mobile Money payment initiated. Customer will receive USSD prompt. (SIMULATION)',
        ];
    }

    /**
     * Simulate payment verification
     */
    private function simulateVerify(string $transactionReference): array
    {
        // Check if it's a simulated transaction
        if (!str_starts_with($transactionReference, 'MP')) {
            return [
                'success' => false,
                'message' => 'Transaction not found',
                'status' => 'not_found',
            ];
        }

        // Simulate various states based on transaction age
        $states = ['pending', 'pending', 'completed', 'completed', 'completed'];
        $status = $states[array_rand($states)];

        if ($status === 'completed') {
            return [
                'success' => true,
                'status' => 'completed',
                'data' => [
                    'transaction_id' => $transactionReference,
                    'status' => 'completed',
                    'amount' => rand(1000, 50000) / 100,
                    'currency' => 'USD',
                    'phone' => '+243' . rand(800000000, 999999999),
                    'completed_at' => now()->toIso8601String(),
                    'mobile_operator' => ['Vodacom', 'Airtel', 'Orange'][rand(0, 2)],
                    'simulator' => true,
                ],
                'message' => 'Payment completed successfully (SIMULATION)',
            ];
        }

        return [
            'success' => false,
            'status' => 'pending',
            'data' => [
                'transaction_id' => $transactionReference,
                'status' => 'pending',
                'message' => 'Waiting for customer confirmation',
                'simulator' => true,
            ],
            'message' => 'Payment still pending (SIMULATION)',
        ];
    }

    /**
     * Simulate refund
     */
    private function simulateRefund(string $transactionReference, float $amount): array
    {
        if (!str_starts_with($transactionReference, 'MP')) {
            return [
                'success' => false,
                'message' => 'Transaction not found',
            ];
        }

        $refundId = 'MPR' . strtoupper(uniqid()) . rand(100, 999);

        return [
            'success' => true,
            'refund_id' => $refundId,
            'data' => [
                'refund_id' => $refundId,
                'original_transaction' => $transactionReference,
                'amount' => $amount,
                'status' => 'completed',
                'message' => 'Refund sent to customer mobile wallet',
                'completed_at' => now()->toIso8601String(),
                'simulator' => true,
            ],
            'message' => 'Refund processed successfully (SIMULATION)',
        ];
    }
}
