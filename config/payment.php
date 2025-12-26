<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Payment Gateway Configuration
    |--------------------------------------------------------------------------
    */

    'stripe' => [
        'api_key' => env('STRIPE_API_KEY', 'sk_test_simulation'),
        'public_key' => env('STRIPE_PUBLIC_KEY', 'pk_test_simulation'),
        'webhook_secret' => env('STRIPE_WEBHOOK_SECRET'),
        'simulate' => env('STRIPE_SIMULATE', true), // Set to true for testing
    ],

    'maishapay' => [
        'api_url' => env('MAISHAPAY_API_URL', 'https://api.maishapay.test'),
        'api_key' => env('MAISHAPAY_API_KEY', 'test_api_key'),
        'webhook_secret' => env('MAISHAPAY_WEBHOOK_SECRET'),
        'simulate' => env('MAISHAPAY_SIMULATE', true), // Set to true for testing
    ],

    /*
    |--------------------------------------------------------------------------
    | Default Currency
    |--------------------------------------------------------------------------
    */

    'default_currency' => env('PAYMENT_CURRENCY', 'USD'),

    /*
    |--------------------------------------------------------------------------
    | Payment Methods
    |--------------------------------------------------------------------------
    | Available payment methods for the hotel
    */

    'methods' => [
        'cash' => [
            'enabled' => true,
            'label' => 'Cash',
        ],
        'card' => [
            'enabled' => true,
            'label' => 'Credit/Debit Card (Manual)',
        ],
        'stripe' => [
            'enabled' => true,
            'label' => 'Card Payment (Stripe)',
        ],
        'mobile_money_maishapay' => [
            'enabled' => true,
            'label' => 'Mobile Money (MaishaPay)',
        ],
        'bank_transfer' => [
            'enabled' => true,
            'label' => 'Bank Transfer',
        ],
    ],
];
