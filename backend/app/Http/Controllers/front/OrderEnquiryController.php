<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use App\Models\OrderEnquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class OrderEnquiryController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'required|numeric',
            'city' => 'required',
            'address' => 'required',
            'location' => 'required',
            'package_plan' => 'required',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validator->errors()
            ]);
        }
        // $mailData = [
        //     'name' => $request->name,
        //     'email' => $request->email,
        //     'phone' => $request->phone,
        //     'subject' => $request->subject,
        //     'message' => $request->message
        // ];

        // Mail::to('kalpantpoddar420@gmail.com')->send(new ContactEmail($mailData));

        $contact = new OrderEnquiry();

        $contact->name = $request->name;
        $contact->email = $request->email;
        $contact->phone = $request->phone;
        $contact->state = $request->state;
        $contact->city = $request->city;
        $contact->address = $request->address;
        $contact->location = $request->location;
        $contact->package_plan = $request->package_plan;

        $contact->save();
        return response()->json([
            'status' => true,
            'message' => 'Order Enquiry send successfully',
        ]);
    }
}
