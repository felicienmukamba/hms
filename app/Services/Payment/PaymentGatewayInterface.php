<?php

namespace App\Services\Payment;

interface PaymentGatewayInterface
{
    /**
     * Initiate a payment transaction
     *
     * @param array $data Payment data (amount, currency, reference, etc.)
     * @return array Response with success status and transaction details
     */
    public function initiate(array $data): array;

    /**
     * Verify a payment transaction status
     *
     * @param string $transactionReference
     * @return array Response with payment status
     */
    public function verify(string $transactionReference): array;

    /**
     * Refund a completed transaction
     *
     * @param string $transactionReference
     * @param float $amount
     * @return array Response with refund status
     */
    public function refund(string $transactionReference, float $amount): array;
}
