<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderEnquiry extends Model
{
    // Define the fillable attributes for mass assignment
    protected $fillable = [
        'name',
        'email',
        'phone',        
        'state',
        'city',
        'address',
        'location',
        'package_plan'
    ];
}
