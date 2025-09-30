<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Farmaco extends Model
{
    use HasFactory;

    protected $fillable = [
        'descripcion',
        'dosis',
        'forma_farmaceutica',
        'stock_maximo',
        'stock_fisico',
        'controlado',
        'fecha_vencimiento'
    ];

    protected $casts = [
        'fecha_vencimiento' => 'date',
        'controlado' => 'boolean',
        'stock_fisico' => 'integer',
        'stock_maximo' => 'integer',
    ];

    public function areas()
    {
        return $this->belongsToMany(Area::class);
    }

    public function salidas()
    {
        return $this->belongsToMany(Salida::class);
    }

    // Accessor para verificar si el fármaco está próximo a vencer
    public function getIsExpiringSoonAttribute()
    {
        if (!$this->fecha_vencimiento) {
            return false;
        }

        $daysUntilExpiry = Carbon::now()->diffInDays($this->fecha_vencimiento, false);
        return $daysUntilExpiry <= 30 && $daysUntilExpiry >= 0;
    }

    // Accessor para verificar si el fármaco está vencido
    public function getIsExpiredAttribute()
    {
        if (!$this->fecha_vencimiento) {
            return false;
        }

        return Carbon::now()->isAfter($this->fecha_vencimiento);
    }

    // Accessor para verificar si el stock está bajo
    public function getIsLowStockAttribute()
    {
        return $this->stock_fisico <= ($this->stock_maximo * 0.2); // 20% del stock máximo
    }
}
