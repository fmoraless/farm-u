<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;

class ApiDocumentationController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'message' => 'Farm-U API Documentation',
            'version' => '1.0.0',
            'base_url' => url('/api'),
            'endpoints' => [
                'auth' => [
                    'POST /auth/register' => 'Registrar nuevo usuario',
                    'POST /auth/login' => 'Iniciar sesión',
                    'GET /auth/me' => 'Obtener información del usuario autenticado',
                    'POST /auth/logout' => 'Cerrar sesión',
                    'POST /auth/logout-all' => 'Cerrar sesión en todos los dispositivos',
                ],
                'farmacos' => [
                    'GET /farmacos' => 'Listar todos los fármacos',
                    'POST /farmacos' => 'Crear nuevo fármaco',
                    'GET /farmacos/{id}' => 'Obtener fármaco específico',
                    'PUT /farmacos/{id}' => 'Actualizar fármaco',
                    'DELETE /farmacos/{id}' => 'Eliminar fármaco',
                    'GET /farmacos/area/{areaId}' => 'Obtener fármacos por área',
                ],
                'areas' => [
                    'GET /areas' => 'Listar todas las áreas',
                    'POST /areas' => 'Crear nueva área',
                    'GET /areas/{id}' => 'Obtener área específica',
                    'PUT /areas/{id}' => 'Actualizar área',
                    'DELETE /areas/{id}' => 'Eliminar área',
                    'GET /areas/botiquin/list' => 'Obtener fármacos del botiquín',
                    'GET /areas/carro/list' => 'Obtener fármacos del carro',
                    'GET /areas/maletin/list' => 'Obtener fármacos del maletín',
                ],
                'salidas' => [
                    'GET /salidas' => 'Listar todas las salidas',
                    'POST /salidas' => 'Registrar nueva salida',
                    'GET /salidas/{id}' => 'Obtener salida específica',
                    'GET /salidas/user/me' => 'Obtener salidas del usuario autenticado',
                    'GET /salidas/date-range' => 'Obtener salidas por rango de fechas',
                ],
                'dashboard' => [
                    'GET /dashboard' => 'Obtener datos completos del dashboard (fármacos por área, stock bajo, estadísticas)',
                    'GET /dashboard/statistics' => 'Obtener solo estadísticas resumidas del dashboard',
                ],
            ],
            'authentication' => [
                'type' => 'Bearer Token',
                'header' => 'Authorization: Bearer {token}',
                'note' => 'Todas las rutas excepto /auth/register y /auth/login requieren autenticación'
            ],
            'response_format' => [
                'success' => [
                    'success' => true,
                    'message' => 'Mensaje descriptivo',
                    'data' => 'Datos de respuesta'
                ],
                'error' => [
                    'success' => false,
                    'message' => 'Mensaje de error',
                    'error' => 'Detalle del error (opcional)',
                    'errors' => 'Errores de validación (opcional)'
                ]
            ]
        ]);
    }
}
