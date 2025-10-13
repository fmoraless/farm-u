<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FarmacoController;
use App\Http\Controllers\Api\AreaController;
use App\Http\Controllers\Api\SalidaController;
use App\Http\Controllers\Api\ApiDocumentationController;
use App\Http\Controllers\Api\DashboardController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// API Documentation
Route::get('/', [ApiDocumentationController::class, 'index']);

// Public routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::post('/auth/logout-all', [AuthController::class, 'logoutAll']);

    // User info
    Route::get('/user', function (Request $request) {
        return response()->json([
            'success' => true,
            'data' => $request->user()
        ]);
    });

    // Dashboard routes
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::get('/dashboard/statistics', [DashboardController::class, 'statistics']);

    // Farmacos routes
    Route::apiResource('farmacos', FarmacoController::class);
    Route::get('/farmacos/area/{areaId}', [FarmacoController::class, 'getByArea']);

    // Areas routes
    Route::apiResource('areas', AreaController::class);
    Route::get('/areas/botiquin/list', [AreaController::class, 'botiquinList']);
    Route::get('/areas/carro/list', [AreaController::class, 'carroList']);
    Route::get('/areas/maletin/list', [AreaController::class, 'maletinList']);

    // Salidas routes
    Route::apiResource('salidas', SalidaController::class)->only(['index', 'store', 'show']);
    Route::get('/salidas/user/me', [SalidaController::class, 'getUserSalidas']);
    Route::get('/salidas/date-range', [SalidaController::class, 'getSalidasByDateRange']);
});
