<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Reviews;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewsController extends Controller
{
        public function index(){
        $result = Reviews::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $result
        ]);
    }

    public function store(Request $request){
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'review' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $result = new Reviews();
        $result->name = $request->name;
        $result->review = $request->review;
        $result->address = $request->address;
        $result->rating = $request->rating;
        $result->status = $request->status;
        $result->save();

        return response()->json([
            'status' => true,
            'message' => 'Review created successfully',
            'data' => $result
        ]);
    }

    public function show($id)
    {
        $result = Reviews::find($id);
        if ($result == null) {
            return response()->json([
                'status' => false,
                'message' => 'Review not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $result
        ]);
    }

    public function update(Request $request,  $id)
    {
        $result = Reviews::find($id);
        if ($result == null) {
            return response()->json([
                'status' => false,
                'message' => 'Review not found'
            ]);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'review' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $result->name = $request->name;
        $result->review = $request->review;
        $result->address = $request->address;
        $result->rating = $request->rating;
        $result->status = $request->status;
        $result->save();

        return response()->json([
            'status' => true,
            'message' => 'Review updated successfully',
            'data' => $result
        ]);
    }
    
    public function destroy($id)
    {
        $package = Reviews::find($id);
        if ($package == null) {
            return response()->json([
                'status' => false,
                'message' => 'Review not found'
            ]);
        }
        $package->delete();
        return response()->json([
            'status' => true,
            'message' => 'Review deleted successfully'
        ]);
    }
}
