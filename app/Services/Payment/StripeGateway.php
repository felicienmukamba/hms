<?php

namespace App\Services\Payment;

use Illuminate\Support\Facades\Log;

/**
 * Stripe Payment Gateway Simulator
 * This is a simulator for testing - replace with real Stripe SDK in production
 */
class StripeGateway implements PaymentGatewayInterface
{
    private string $apiKey;
    private bool $simulateMode;

    public function __construct()
    {
        $this->apiKey = config('payment.stripe.api_key', 'sk_test_simulation');
        $this->simulateMode = config('payment.stripe.simulate', true);
    }

    public function initiate(array $data): array
    {
        Log::info('Stripe Payment Initiation', $data);

        if ($this->simulateMode) {
            return $this->simulateInitiate($data);
        }

        // In production, use real Stripe SDK:
        // \Stripe\Stripe::setApiKey($this->apiKey);
        // $intent = \Stripe\PaymentIntent::create([...]);

        return [
            'success' => false,
            'message' => 'Real Stripe integration not configured',
        ];
    }

    public function verify(string $transactionReference): array
    {
        Log::info('Stripe Payment Verification', ['ref' => $transactionReference]);

        if ($this->simulateMode) {
            return $this->simulateVerify($transactionReference);
        }

        return [
            'success' => false,
            'message' => 'Real Stripe integration not configured',
        ];
    }

    public function refund(string $transactionReference, float $amount): array
    {
        Log::info('Stripe Refund Request', [
            'ref' => $transactionReference,
            'amount' => $amount
        ]);

        if ($this->simulateMode) {
            return $this->simulateRefund($transactionReference, $amount);
        }

        return [
            'success' => false,
            'message' => 'Real Stripe integration not configured',
        ];
    }

    /**
     * Simulate payment initiation
     */
    private function simulateInitiate(array $data): array
    {
        // Simulate 95% success rate
        $success = rand(1, 100) <= 95;

        if (!$success) {
            return [
                'success' => false,
                'message' => 'Simulated payment declined - insufficient funds',
                'data' => [
                    'error_code' => 'card_declined',
                    'decline_code' => 'insufficient_funds',
                ],
            ];
        }

        $transactionId = 'pi_sim_' . uniqid() . rand(1000, 9999);

        return [
            'success' => true,
            'transaction_reference' => $transactionId,
            'status' => 'requires_confirmation',
            'data' => [
                'id' => $transactionId,
                'amount' => $data['amount'],
                'currency' => $data['currency'] ?? 'USD',
                'status' => 'requires_confirmation',
                'client_secret' => 'pi_secret_' . bin2hex(random_bytes(16)),
                'created_at' => now()->toIso8601String(),
                'metadata' => [
                    'reference' => $data['reference'] ?? null,
                    'simulator' => true,
                ],
            ],
            'message' => 'Payment initiated successfully (SIMULATION)',
        ];
    }

    /**
     * Simulate payment verification
     */
    private function simulateVerify(string $transactionReference): array
    {
        // Check if it's a simulated transaction
        if (!str_starts_with($transactionReference, 'pi_sim_')) {
            return [
                'success' => false,
                'message' => 'Transaction not found',
                'status' => 'not_found',
            ];
        }

        // Simulate payment success
        return [
            'success' => true,
            'status' => 'succeeded',
            'data' => [
                'id' => $transactionReference,
                'status' => 'succeeded',
                'amount_received' => rand(1000, 50000) / 100,
                'currency' => 'USD',
                'paid_at' => now()->toIso8601String(),
                'payment_method' => 'card_' . rand(1000, 9999),
                'simulator' => true,
            ],
            'message' => 'Payment verified successfully (SIMULATION)',
        ];
    }

    /**
     * Simulate refund
     */
    private function simulateRefund(string $transactionReference, float $amount): array
    {
        if (!str_starts_with($transactionReference, 'pi_sim_')) {
            return [
                'success' => false,
                'message' => 'Transaction not found',
            ];
        }

        $refundId = 're_sim_' . uniqid() . rand(1000, 9999);

        return [
            'success' => true,
            'refund_id' => $refundId,
            'data' => [
                'id' => $refundId,
                'payment_intent' => $transactionReference,
                'amount' => $amount,
                'status' => 'succeeded',
                'created_at' => now()->toIso8601String(),
                'simulator' => true,
            ],
            'message' => 'Refund processed successfully (SIMULATION)',
        ];
    }
}
