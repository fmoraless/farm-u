<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Farmaco;
use App\Models\Area;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FarmacoController extends Controller
{
    /**
     * Display a listing of farmacos
     */
    public function index()
    {
        try {
            $farmacos = Farmaco::with('areas')->get();

            return response()->json([
                'success' => true,
                'message' => 'Farmacos retrieved successfully',
                'data' => $farmacos
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving farmacos',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created farmaco
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'descripcion' => 'required|string|max:255',
            'forma_farmaceutica' => 'required|string|max:255',
            'dosis' => 'required|string|max:255',
            'stock_fisico' => 'required|integer|min:0',
            'stock_maximo' => 'required|integer|min:0',
            'fecha_vencimiento' => 'required|date',
            'controlado' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $farmaco = Farmaco::create($request->all());
            $farmaco->load('areas');

            return response()->json([
                'success' => true,
                'message' => 'Farmaco created successfully',
                'data' => $farmaco
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating farmaco',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified farmaco
     */
    public function show($id)
    {
        try {
            $farmaco = Farmaco::with('areas')->findOrFail($id);

            return response()->json([
                'success' => true,
                'message' => 'Farmaco retrieved successfully',
                'data' => $farmaco
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Farmaco not found',
                'error' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Update the specified farmaco
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'descripcion' => 'sometimes|required|string|max:255',
            'forma_farmaceutica' => 'sometimes|required|string|max:255',
            'dosis' => 'sometimes|required|string|max:255',
            'stock_fisico' => 'sometimes|required|integer|min:0',
            'stock_maximo' => 'sometimes|required|integer|min:0',
            'fecha_vencimiento' => 'sometimes|required|date',
            'controlado' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation errors',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $farmaco = Farmaco::findOrFail($id);
            $farmaco->update($request->all());

            // Sync areas if provided
            if ($request->has('area_ids')) {
                $farmaco->areas()->sync($request->area_ids);
            }

            $farmaco->load('areas');

            return response()->json([
                'success' => true,
                'message' => 'Farmaco updated successfully',
                'data' => $farmaco
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating farmaco',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified farmaco
     */
    public function destroy($id)
    {
        try {
            $farmaco = Farmaco::findOrFail($id);
            $farmaco->delete();

            return response()->json([
                'success' => true,
                'message' => 'Farmaco deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting farmaco',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get farmacos by area
     */
    public function getByArea($areaId)
    {
        try {
            $area = Area::findOrFail($areaId);
            $farmacos = $area->farmacos;

            return response()->json([
                'success' => true,
                'message' => 'Farmacos by area retrieved successfully',
                'data' => [
                    'area' => $area,
                    'farmacos' => $farmacos
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving farmacos by area',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
