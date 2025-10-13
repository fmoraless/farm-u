<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Farmaco;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Get dashboard data for mobile app
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        try {
            // Obtener medicamentos por área
            $botiquin = Farmaco::whereHas('areas', function ($query) {
                $query->where('nombre_area', 'botiquín urgencias');
            })->with(['areas'])->get();

            $carro = Farmaco::whereHas('areas', function ($query) {
                $query->where('nombre_area', 'carro de paro urgencias');
            })->with(['areas'])->get();

            $maletin = Farmaco::whereHas('areas', function ($query) {
                $query->where('nombre_area', 'maletín urgencias');
            })->with(['areas'])->get();

            // Obtener medicamentos con stock bajo
            $stockBajo = Farmaco::whereColumn('stock_fisico', '<', 'stock_maximo')
                ->with(['areas'])
                ->get();

            // Estadísticas adicionales para el dashboard móvil
            $estadisticas = [
                'total_farmacos' => Farmaco::count(),
                'total_botiquin' => $botiquin->count(),
                'total_carro' => $carro->count(),
                'total_maletin' => $maletin->count(),
                'total_stock_bajo' => $stockBajo->count(),
                'porcentaje_stock_bajo' => Farmaco::count() > 0
                    ? round(($stockBajo->count() / Farmaco::count()) * 100, 2)
                    : 0
            ];

            return response()->json([
                'success' => true,
                'message' => 'Dashboard data retrieved successfully',
                'data' => [
                    'botiquin' => $botiquin,
                    'carro' => $carro,
                    'maletin' => $maletin,
                    'stock_bajo' => $stockBajo,
                    'estadisticas' => $estadisticas
                ]
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving dashboard data',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get summary statistics for dashboard
     *
     * @return JsonResponse
     */
    public function statistics(): JsonResponse
    {
        try {
            $totalFarmacos = Farmaco::count();
            $stockBajo = Farmaco::whereColumn('stock_fisico', '<', 'stock_maximo')->count();

            $botiquinCount = Farmaco::whereHas('areas', function ($query) {
                $query->where('nombre_area', 'botiquín urgencias');
            })->count();

            $carroCount = Farmaco::whereHas('areas', function ($query) {
                $query->where('nombre_area', 'carro de paro urgencias');
            })->count();

            $maletinCount = Farmaco::whereHas('areas', function ($query) {
                $query->where('nombre_area', 'maletín urgencias');
            })->count();

            $estadisticas = [
                'total_farmacos' => $totalFarmacos,
                'stock_bajo' => $stockBajo,
                'porcentaje_stock_bajo' => $totalFarmacos > 0
                    ? round(($stockBajo / $totalFarmacos) * 100, 2)
                    : 0,
                'areas' => [
                    'botiquin' => $botiquinCount,
                    'carro' => $carroCount,
                    'maletin' => $maletinCount
                ]
            ];

            return response()->json([
                'success' => true,
                'message' => 'Statistics retrieved successfully',
                'data' => $estadisticas
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving statistics',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
