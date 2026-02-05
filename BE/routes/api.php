<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ReportController;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/test', function () {
    return response()->json(['test' => 'test'], 201);
});

Route::group(['middleware' => ['auth:sanctum']], function () {
    Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function () {
        $start = microtime(true);
        $user = Auth::user();
        $end = microtime(true);
        Log::info("Time taken for /user route: " . ($end - $start) . " seconds");
        return response()->json(['user' => $user], 200);
    });

    Route::patch('/updateUser/{id}', [AuthController::class, 'updateUser']);

    // Categories API
    Route::resource('/category', CategoryController::class);

    // Products API
    Route::resource('/product', ProductController::class);
    Route::patch('/updateProductStock', [ProductController::class, 'updateProductStock']);

    // Order Api
    Route::resource('/order', OrderController::class);

    // Report Api
    Route::get('/getReports', [ReportController::class, 'GetReports']);
    Route::get('/filterReports', [ReportController::class, 'GetReportsWithFilter']);

    // Expense Api
    Route::resource('/expense', ExpenseController::class);
    Route::get('/filterExpense', [ExpenseController::class, 'filterShow']);
});
