<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ExerciseController;
use App\Http\Controllers\WorkoutExerciseController;
use App\Http\Controllers\WorkoutSessionController;
use App\Http\Controllers\WorkoutSetController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PasswordResetController;
use App\Http\Controllers\PersonalRecordController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\WorkoutTemplateController;
use App\Http\Controllers\WorkoutTemplateExerciseController;
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
Route::get('/exercises',[ExerciseController::class,'index'])->middleware('auth:sanctum');
Route::post('/exercises',[ExerciseController::class,'store'])->middleware('auth:sanctum');
Route::get('/exercises/{id}',[ExerciseController::class,'show'])->middleware('auth:sanctum');
Route::patch('/exercises/{id}',[ExerciseController::class,'update'])->middleware('auth:sanctum');
Route::delete('/exercises/{id}',[ExerciseController::class,'destroy'])->middleware('auth:sanctum');
Route::get('/workoutexercises',[WorkoutExerciseController::class,'index'])->middleware('auth:sanctum');
Route::post('/workoutexercises',[WorkoutExerciseController::class,'store'])
->middleware('auth:sanctum');
Route::get('workoutexercises/{id}',[WorkoutExerciseController::class,'show'])
->middleware('auth:sanctum');
Route::patch('workoutexercises/{id}',[WorkoutExerciseController::class,'update'])
->middleware('auth:sanctum');
Route::delete('workoutexercises/{id}',[WorkoutExerciseController::class,'destroy'])
->middleware('auth:sanctum');
Route::get('/workout-sessions', [WorkoutSessionController::class, 'index'])->middleware('auth:sanctum');
Route::post('/workout-sessions', [WorkoutSessionController::class, 'store'])
->middleware('auth:sanctum');
Route::get('workout-sessions/{id}',[WorkoutSessionController::class,'show'])
->middleware('auth:sanctum');
Route::patch('/workout-sessions/{id}/finish', [WorkoutSessionController::class, 'finish'])
    ->middleware('auth:sanctum');
Route::delete('workout-sessions/{id}',[WorkoutSessionController::class,'destroy'])
->middleware('auth:sanctum');
Route::patch('/workout_sessions/{id}',[WorkoutSessionController::class,'finish'])->middleware('auth:sanctum');
Route::get('/workout-sets',[WorkoutSetController::class,'index'])->middleware('auth:sanctum');
Route::post('/workout-sets',[WorkoutSetController::class,'store'])->middleware('auth:sanctum');
Route::get('/workout-sets/{id}',[WorkoutSetController::class,'show'])->middleware('auth:sanctum');
Route::patch('/workout-sets/{id}',[WorkoutSetController::class,'update'])->middleware('auth:sanctum');
Route::delete('/workout-sets/{id}',[WorkoutSetController::class,'destroy'])->middleware('auth:sanctum');
Route::post('/user/register',[AuthController::class,'register'])->middleware('throttle:3,15');
Route::post('/user/login',[AuthController::class,'login'])->middleware('throttle:3,15');
Route::post('/user/logout',[AuthController::class,'logout'])->middleware('auth:sanctum');
Route::post('/user/forgot-password',[PasswordResetController::class,'forgotPassword'])->middleware('throttle:3,15');
Route::post('/user/reset-password',[PasswordResetController::class,'resetPassword']);
Route::get('/workout-templates',[WorkoutTemplateController::class,'index'])->middleware('auth:sanctum');
Route::post('/workout-templates',[WorkoutTemplateController::class,'store'])->middleware('auth:sanctum');
Route::get('/workout-templates/{id}',[WorkoutTemplateController::class,'show'])->middleware('auth:sanctum');
Route::patch('/workout-templates/{id}',[WorkoutTemplateController::class,'update'])->middleware('auth:sanctum');
Route::delete('/workout-templates/{id}',[WorkoutTemplateController::class,'destroy'])->middleware('auth:sanctum');
Route::post('/workout-templates-exercises',[WorkoutTemplateExerciseController::class,'store'])->middleware('auth:sanctum');
Route::delete('/workout-templates-exercises/{id}',[WorkoutTemplateExerciseController::class,'destroy'])->middleware('auth:sanctum');
Route::get('/posts',[PostController::class,'index'])->middleware('auth:sanctum');
Route::post('/posts',[PostController::class,'store'])->middleware('auth:sanctum');
Route::get('/posts/own-posts',[PostController::class,'showUserPosts'])->middleware('auth:sanctum');
Route::get('/posts/{id}',[PostController::class,'show'])->middleware('auth:sanctum');
Route::delete('/posts/{id}',[PostController::class,'destroy'])->middleware('auth:sanctum');
Route::get('/pr',[PersonalRecordController::class,'index'])->middleware('auth:sanctum');





