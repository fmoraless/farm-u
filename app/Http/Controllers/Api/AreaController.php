<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Area;
use App\Models\Farmaco;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AreaController extends Controller
{
    /**
     * Display a listing of areas
     */
    public function index()
    {
        try {
            $areas = Area::with('farmacos')->get();

            return response()->json([
                'success' => true,
                'message' => 'Areas retrieved successfully',
                'data' => $areas
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving areas',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created area
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombre_area' => 'required|string|max:255|unique:areas',
            'descripcion' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $area = Area::create($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Area created successfully',
                'data' => $area
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating area',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified area
     */
    public function show($id)
    {
        try {
            $area = Area::with('farmacos')->findOrFail($id);

            return response()->json([
                'success' => true,
                'message' => 'Area retrieved successfully',
                'data' => $area
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Area not found',
                'error' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Update the specified area
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'nombre_area' => 'sometimes|required|string|max:255|unique:areas,nombre_area,' . $id,
            'descripcion' => 'nullable|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $area = Area::findOrFail($id);
            $area->update($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Area updated successfully',
                'data' => $area
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating area',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified area
     */
    public function destroy($id)
    {
        try {
            $area = Area::findOrFail($id);
            $area->delete();

            return response()->json([
                'success' => true,
                'message' => 'Area deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting area',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get botiquin farmacos
     */
    public function botiquinList()
    {
        try {
            $farmacos = Farmaco::join('area_farmaco','area_farmaco.farmaco_id','farmacos.id')
                ->join('areas','areas.id','area_farmaco.area_id')
                ->select('areas.nombre_area','farmacos.descripcion','farmacos.stock_maximo',
                        'farmacos.controlado','farmacos.fecha_vencimiento','areas.id as area_id',
                        'farmacos.id as farmaco_id', 'farmacos.forma_farmaceutica',
                        'farmacos.dosis', 'farmacos.stock_fisico')
                ->where('nombre_area','botiquín urgencias')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Botiquin farmacos retrieved successfully',
                'data' => $farmacos
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving botiquin farmacos',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get carro farmacos
     */
    public function carroList()
    {
        try {
            $farmacos = Farmaco::join('area_farmaco','area_farmaco.farmaco_id','farmacos.id')
                ->join('areas','areas.id','area_farmaco.area_id')
                ->select('areas.nombre_area','farmacos.descripcion','farmacos.stock_maximo',
                        'farmacos.controlado','farmacos.fecha_vencimiento','areas.id as area_id',
                        'farmacos.id as farmaco_id', 'farmacos.forma_farmaceutica',
                        'farmacos.dosis', 'farmacos.stock_fisico')
                ->where('nombre_area','carro de paro urgencias')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Carro farmacos retrieved successfully',
                'data' => $farmacos
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving carro farmacos',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get maletin farmacos
     */
    public function maletinList()
    {
        try {
            $farmacos = Farmaco::join('area_farmaco','area_farmaco.farmaco_id','farmacos.id')
                ->join('areas','areas.id','area_farmaco.area_id')
                ->select('areas.nombre_area','farmacos.descripcion','farmacos.stock_maximo',
                        'farmacos.controlado','farmacos.fecha_vencimiento','areas.id as area_id',
                        'farmacos.id as farmaco_id', 'farmacos.forma_farmaceutica',
                        'farmacos.dosis', 'farmacos.stock_fisico')
                ->where('nombre_area','maletín urgencias')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Maletin farmacos retrieved successfully',
                'data' => $farmacos
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving maletin farmacos',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
