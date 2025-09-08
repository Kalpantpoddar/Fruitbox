<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\FruitsPackage;
use Illuminate\Http\Request;

class FruitsPackageController extends Controller
{
    public function allFruitsPackage() {
        $result = FruitsPackage::where('status', 1)->orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $result
        ]);
    }
}
