<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CorporatePartnerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'company_name' => 'required|string|max:255',
            'tax_id' => 'nullable|string|max:100',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'billing_address' => 'required|string',
            'credit_limit' => 'required|numeric|min:0',
            'billing_cycle' => 'required|in:weekly,monthly',
            'payment_terms_days' => 'required|integer|min:0',
            'contact_person_name' => 'nullable|string|max:255',
            'contact_person_phone' => 'nullable|string|max:50',
            'status' => 'sometimes|required|in:active,suspended,inactive',
        ];
    }
}
