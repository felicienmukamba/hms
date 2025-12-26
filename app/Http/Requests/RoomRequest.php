<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RoomRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $roomId = $this->route('room') ? $this->route('room')->id : null;

        return [
            'room_number' => 'required|string|max:50|unique:rooms,room_number,' . $roomId,
            'room_type_id' => 'required|exists:room_types,id',
            'floor' => 'nullable|string|max:50',
            'notes' => 'nullable|string',
            'status' => 'required|in:available,occupied,maintenance,cleaning',
        ];
    }
}
