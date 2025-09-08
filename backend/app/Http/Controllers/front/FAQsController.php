<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\Faqs;
use Illuminate\Http\Request;

class FAQsController extends Controller
{
    public function allFaqs() {
        $result = Faqs::where('status', 1)->orderBy('created_at', 'asc')->get();
        return response()->json([
            'status' => true,
            'data' => $result
        ]);
    }
}
