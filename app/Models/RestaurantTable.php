<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class RestaurantTable extends Model
{
    use HasFactory;

    protected $fillable = [
        'table_number',
        'location',
        'capacity',
        'status',
        'qr_token',
    ];

    protected static function boot()
    {
        parent::boot();
        
        static::creating(function ($table) {
            if (!$table->qr_token) {
                $table->qr_token = Str::random(32);
            }
        });
    }

    public function orders()
    {
        return $this->hasMany(Order::class, 'table_id');
    }
}
