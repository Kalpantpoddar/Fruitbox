<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\PackageCategory;
use Illuminate\Http\Request;

class PackageCategoryController extends Controller
{
    public function allPackageCategory() {
        $result = PackageCategory::where('status', 1)->orderBy('created_at', 'asc')->get();
        return response()->json([
            'status' => true,
            'data' => $result
        ]);
    }
}
