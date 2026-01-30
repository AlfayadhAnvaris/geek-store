<?php

namespace App\Http\Controllers\Account;

use App\Http\Controllers\Controller;
use App\Models\Slider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SliderController extends Controller
{
    public function index()
{
//get sliders
$sliders = Slider::latest()->paginate(5);
//return inertia



return inertia('Account/Sliders/Index', [
'sliders' => $sliders,
]);
}

public function store(Request $request)
{
/**
* Validate request
*/
$this->validate($request, [
'link' => 'required',
'image' => 'required|mimes:png,jpg',
]);
//upload image
$image = $request->file('image');
$image->storeAs('public/sliders', $image->hashName());
//create slider
Slider::create([
'link' => $request->link,
'image' => $image->hashName()
]);
//redirect
return redirect()->route('account.sliders.index');
}

public function destroy($id)
{
//find slider by ID
$slider = Slider::findOrFail($id);


//remove image from server
Storage::disk('local')->delete('public/sliders/'.basename($slider->image
));
//delete slider
$slider->delete();
//redirect
return redirect()->route('account.sliders.index');
}
}
