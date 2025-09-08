<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Faqs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FAQsController extends Controller
{
    public function index(){
        $faqs = Faqs::where('status', 1)->orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $faqs
        ]);
    }

    public function store(Request $request){
        $validator = Validator::make($request->all(), [
            'question' => 'required',
            'answer' => 'required'
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $result = new Faqs();
        $result->question = $request->question;
        $result->answer = $request->answer;
        $result->status = $request->status;
        $result->save();

        return response()->json([
            'status' => true,
            'message' => 'Faqs created successfully',
            'data' => $result
        ]);
    }

    public function show($id)
    {
        $result = Faqs::find($id);
        if ($result == null) {
            return response()->json([
                'status' => false,
                'message' => 'Faqs not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $result
        ]);
    }

    public function update(Request $request,  $id)
    {
        $result = Faqs::find($id);
        if ($result == null) {
            return response()->json([
                'status' => false,
                'message' => 'Faqs not found'
            ]);
        }

        $validator = Validator::make($request->all(), [
            'question' => 'required',
            'answer' => "required"
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        $result->question = $request->question;
        $result->answer = $request->answer;
        $result->status = $request->status;
        $result->save();

        return response()->json([
            'status' => true,
            'message' => 'Faq updated successfully',
            'data' => $result
        ]);
    }
    
    public function destroy($id)
    {
        $package = Faqs::find($id);
        if ($package == null) {
            return response()->json([
                'status' => false,
                'message' => 'Faq not found'
            ]);
        }
        $package->delete();
        return response()->json([
            'status' => true,
            'message' => 'Faq deleted successfully'
        ]);
    }
}