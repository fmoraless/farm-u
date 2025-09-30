<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Salida;
use App\Models\Farmaco;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SalidaController extends Controller
{
    /**
     * Display a listing of salidas
     */
    public function index()
    {
        try {
            $salidas = Salida::with(['farmacos', 'user'])->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'message' => 'Salidas retrieved successfully',
                'data' => $salidas
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving salidas',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created salida
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'farmaco_id' => 'required|exists:farmacos,id',
            'cantidad_salida' => 'required|integer|min:1',
            'observaciones' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $farmaco = Farmaco::findOrFail($request->farmaco_id);

            // Verificar stock disponible
            if ($request->cantidad_salida > $farmaco->stock_fisico) {
                return response()->json([
                    'success' => false,
                    'message' => 'Stock insuficiente',
                    'data' => [
                        'stock_disponible' => $farmaco->stock_fisico,
                        'cantidad_solicitada' => $request->cantidad_salida
                    ]
                ], 400);
            }

            // Crear la salida
            $salida = new Salida();
            $salida->cantidad_salida = $request->cantidad_salida;
            $salida->observaciones = $request->observaciones;
            $salida->user_id = $request->user()->id;
            $salida->fecha_salida = Carbon::now();

            // Calcular el nuevo stock
            $nuevo_stock = $farmaco->stock_fisico - $request->cantidad_salida;
            $salida->stock_actual = $nuevo_stock;
            $salida->save();

            // Actualizar el stock del fármaco
            $farmaco->update(['stock_fisico' => $nuevo_stock]);

            // Sincronizar la relación con los fármacos
            $salida->farmacos()->sync([$request->farmaco_id]);

            // Cargar relaciones para la respuesta
            $salida->load(['farmacos', 'user']);

            return response()->json([
                'success' => true,
                'message' => 'Salida created successfully',
                'data' => $salida
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating salida',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified salida
     */
    public function show($id)
    {
        try {
            $salida = Salida::with(['farmacos', 'user'])->findOrFail($id);

            return response()->json([
                'success' => true,
                'message' => 'Salida retrieved successfully',
                'data' => $salida
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Salida not found',
                'error' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Get salidas by user
     */
    public function getUserSalidas(Request $request)
    {
        try {
            $salidas = Salida::with(['farmacos', 'user'])
                ->where('user_id', $request->user()->id)
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'User salidas retrieved successfully',
                'data' => $salidas
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving user salidas',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get salidas by date range
     */
    public function getSalidasByDateRange(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'fecha_inicio' => 'required|date',
            'fecha_fin' => 'required|date|after_or_equal:fecha_inicio',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $salidas = Salida::with(['farmacos', 'user'])
                ->whereBetween('fecha_salida', [$request->fecha_inicio, $request->fecha_fin])
                ->orderBy('fecha_salida', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Salidas by date range retrieved successfully',
                'data' => $salidas
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving salidas by date range',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
