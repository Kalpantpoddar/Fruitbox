<?php

use App\Http\Controllers\admin\FAQsController;
use App\Http\Controllers\admin\FruitsPackageController;
use App\Http\Controllers\admin\OrderEnquiryController;
use App\Http\Controllers\admin\PackageCategoryController;
use App\Http\Controllers\admin\ReviewsController;
use App\Http\Controllers\admin\TempImageController;
use App\Http\Controllers\AuthenticationController;
use App\Http\Controllers\front\OrderEnquiryController as FrontOrderEnquiryController;
use App\Http\Controllers\front\FruitsPackageController as FrontFruitsPackageController;
use App\Http\Controllers\front\PackageCategoryController as FrontPackageCategoryController;
use App\Http\Controllers\front\FAQsController as FrontFAQsController;
use App\Http\Controllers\front\ReviewsController as FrontReviewsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('authenticate', [AuthenticationController::class, 'authenticate']);
Route::get('get-category', [FrontPackageCategoryController::class, 'allPackageCategory']);
Route::get('get-fruit-packages', [FrontFruitsPackageController::class, 'allFruitsPackage']);
// Route::get('show-destination/{id}', [FrontDestinationController::class, 'showDestination']);

Route::get('get-faqs', [FrontFAQsController::class, 'allFaqs']);
Route::get('get-reviews', [FrontReviewsController::class, 'allReviews']);
Route::post('order-enquiry', [FrontOrderEnquiryController::class, 'store']);

Route::group(['middleware' => 'auth:sanctum'], function () {
    Route::post('logout', [AuthenticationController::class, 'logout']);
    Route::get('order-enquiry-list', [OrderEnquiryController::class, 'index']); 

    Route::post('fruits-package', [FruitsPackageController::class, 'store']);
    Route::get('fruits-package', [FruitsPackageController::class, 'index']);
    Route::put('fruits-package/{id}', [FruitsPackageController::class, 'update']);
    Route::get('fruits-package/{id}', [FruitsPackageController::class, 'show']);
    Route::delete('fruits-package/{id}', [FruitsPackageController::class, 'destroy']);
    
    Route::post('package-category', [PackageCategoryController::class, 'store']);
    Route::get('package-category', [PackageCategoryController::class, 'index']);
    Route::put('package-category/{id}', [PackageCategoryController::class, 'update']);
    Route::get('package-category/{id}', [PackageCategoryController::class, 'show']);
    Route::delete('package-category/{id}', [PackageCategoryController::class, 'destroy']);

    Route::post('faqs', [FAQsController::class, 'store']);
    Route::get('faqs', [FAQsController::class, 'index']);
    Route::put('faqs/{id}', [FAQsController::class, 'update']);
    Route::get('faqs/{id}', [FAQsController::class, 'show']);
    Route::delete('faqs/{id}', [FAQsController::class, 'destroy']);

    Route::post('reviews', [ReviewsController::class, 'store']);
    Route::get('reviews', [ReviewsController::class, 'index']);
    Route::put('reviews/{id}', [ReviewsController::class, 'update']);
    Route::get('reviews/{id}', [ReviewsController::class, 'show']);
    Route::delete('reviews/{id}', [ReviewsController::class, 'destroy']);

    Route::post('temp-image', [TempImageController::class, 'store']);
    
});


// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');
