<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\FruitsPackage;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\ImageManager;

class FruitsPackageController extends Controller
{
    public function index()
    {
        $packages = FruitsPackage::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $packages
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => 'required|unique:fruits_packages,slug',
            'category_id' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $packages = new FruitsPackage();
        $packages->title = $request->title;
        $packages->slug = Str::slug($request->slug);
        $packages->category_id = $request->category_id;
        $packages->description = $request->description;
        $packages->status = $request->status;
        $packages->save();

        if($request->imageId > 0){
            $tempImage = TempImage::find($request->imageId);
            if($tempImage != null){
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$packages->id.'.'.$ext;

                // Create thumbnail
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $destPath = public_path('uploads/packages/'.$fileName);
                $manager = new ImageManager(Driver::class);
                $image = $manager->read($sourcePath);
                $image->coverDown(800, 600);
                $image->save($destPath);

                $packages->image = $fileName;
                $packages->save();
            }
        }
        return response()->json([
            'status' => true,
            'message' => 'Fruits Package created successfully',
            'data' => $packages
        ]);
    }

    public function show($id)
    {
        $packages = FruitsPackage::find($id);
        if ($packages == null) {
            return response()->json([
                'status' => false,
                'message' => 'Fruit package not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $packages
        ]);
    }

    public function update(Request $request,  $id)
    {
        $package = FruitsPackage::find($id);
        if ($package == null) {
            return response()->json([
                'status' => false,
                'message' => 'package not found'
            ]);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => "required|unique:fruits_packages,slug,{$id},id",
            'category_id' => 'required'
            
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $package->title = $request->title;
        $package->slug = Str::slug($request->slug);
        $package->category_id = $request->category_id;
        $package->description = $request->description;
        $package->status = $request->status;
        $package->save();

        if($request->imageId > 0){
            $oldImage = $package->image;
            $tempImage = TempImage::find($request->imageId);
            if($tempImage != null){
                $extArray = explode('.', $tempImage->name);
                $ext = last($extArray);

                $fileName = strtotime('now').$package->id.'.'.$ext;

                // Create thumbnail
                $sourcePath = public_path('uploads/temp/'.$tempImage->name);
                $packPath = public_path('uploads/packages/'.$fileName);
                $manager = new ImageManager(Driver::class);
                $image = $manager->read($sourcePath);
                $image->coverDown(500,500);
                $image->save($packPath);

                $package->image = $fileName;
                $package->save();

                // Delete old image
                if($oldImage != ''){
                    File::delete(public_path('uploads/packages/'.$oldImage));
                    
                }
            }
        }
        return response()->json([
            'status' => true,
            'message' => 'Fruits Package updated successfully',
            'data' => $package
        ]);
    }

    public function destroy($id)
    {
        $package = FruitsPackage::find($id);
        if ($package == null) {
            return response()->json([
                'status' => false,
                'message' => 'Fruit package not found'
            ]);
        }
        // Delete image
        if($package->image != ''){
            File::delete(public_path('uploads/packages/'.$package->image));
        }
        $package->delete();
        return response()->json([
            'status' => true,
            'message' => 'Fruit package deleted successfully'
        ]);
    }
}
