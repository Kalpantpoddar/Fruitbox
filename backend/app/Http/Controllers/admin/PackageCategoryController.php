<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\PackageCategory;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class PackageCategoryController extends Controller
{
    public function index()
    {
        $category = PackageCategory::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $category
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => 'required|unique:package_categories,slug',
            'fruits' => 'required',
            'vegetables' => 'required',
            'weight_range' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $category = new PackageCategory();
        $category->title = $request->title;
        $category->slug = Str::slug($request->slug);
        $category->tagline = $request->tagline;
        $category->description = $request->description;
        $category->price = $request->price;
        $category->fruits = $request->fruits;
        $category->vegetables = $request->vegetables;
        $category->sprouts = $request->sprouts;
        $category->dry_fruits = $request->dry_fruits;
        $category->weight_range = $request->weight_range;
        $category->status = $request->status;
        $category->save();
        
        return response()->json([
            'status' => true,
            'message' => 'Package category created successfully',
            'data' => $category
        ]);
    }
    public function show($id)
    {
        $category = PackageCategory::find($id);
        if ($category == null) {
            return response()->json([
                'status' => false,
                'message' => 'Package category not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $category
        ]);
    }
    public function update(Request $request,  $id)
    {
        $category = PackageCategory::find($id);
        if ($category == null) {
            return response()->json([
                'status' => false,
                'message' => 'Package category not found'
            ]);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => "required|unique:package_categories,slug,{$id},id",
            'fruits' => 'required',
            'vegetables' => 'required',
            'weight_range' => 'required'
            
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }

        $category->title = $request->title;
        $category->slug = Str::slug($request->slug);
        $category->tagline = $request->tagline;
        $category->description = $request->description;
        $category->price = $request->price;
        $category->fruits = $request->fruits;
        $category->vegetables = $request->vegetables;
        $category->sprouts = $request->sprouts;
        $category->dry_fruits = $request->dry_fruits;
        $category->weight_range = $request->weight_range;
        $category->status = $request->status;
        $category->save();

        
        return response()->json([
            'status' => true,
            'message' => 'Package category updated successfully',
            'data' => $category
        ]);
    }
    public function destroy($id)
    {
        $category = PackageCategory::find($id);
        if ($category == null) {
            return response()->json([
                'status' => false,
                'message' => 'Package category not found'
            ]);
        }
        $category->delete();    
        return response()->json([
            'status' => true,
            'message' => 'Package category deleted successfully'
        ]);
    }
}
