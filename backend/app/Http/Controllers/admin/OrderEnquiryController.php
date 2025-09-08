<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\OrderEnquiry;
use Illuminate\Http\Request;

class OrderEnquiryController extends Controller
{
    public function index()
    {
        $enquiry = OrderEnquiry::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $enquiry
        ]);
    }
}
