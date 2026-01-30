<?php

namespace App\Http\Controllers\Account;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Color;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index()
{
    $products = Product::when(request()->q, function ($products) {
        $products->where('title', 'like', '%' . request()->q . '%');
    })
    ->with([
        'category',
        'productImages',
        'productSizes'
    ])
    ->latest()
    ->paginate(5);

    $products->appends(['q' => request()->q]);

    return inertia('Account/Products/Index', [
        'products' => $products,
    ]);
}

public function create()
{
//get all categories
$categories = Category::all();
return inertia('Account/Products/Create', [
'categories' => $categories
]);
}

public function store(Request $request)
{

$this->validate($request, [


'title' => 'required',
'category_id' => 'required',
'description' => 'required',
'weight' => 'required',
'product_sizes' => 'required|array|min:2'
]);
/**
* Create product
*/
$product = Product::create([
'title' => $request->title,
'slug' => Str::slug($request->title, '-'),
'category_id' => $request->category_id,
'description' => $request->description,
'weight' => $request->weight,
]);
//insert product size and price
if($request->product_sizes > 0) {
foreach($request->product_sizes as $data) {
$product->productSizes()->create([
'size' => $data['size'],
'price' => (int) $data['price']
]);
}
}
//redirect
return redirect()->route('account.products.index');
}

public function show($id)
{
//get product by ID
$product = Product::findOrFail($id);
//get relation productImages with pagination



$product->setRelation('productImages',
$product->productImages()->with('color')->paginate(5));
//get all colors
$colors = Color::all();
//return
return inertia('Account/Products/Show', [
'product' => $product,
'colors' => $colors
]);
}

public function edit($id)
{
//get product
$product = Product::with('productSizes')->findOrFail($id);
//get all categories
$categories = Category::all();
//render with inertia
return inertia('Account/Products/Edit', [
'product' => $product,
'categories' => $categories
]);
}

public function update(Request $request, Product $product)
{
/**
* Validate request
*/


$this->validate($request, [
'title' => 'required',
'category_id' => 'required',
'description' => 'required',
'weight' => 'required',
'product_sizes' => 'required|array|min:2'
]);
/**
* Create product
*/
$product->update([
'title' => $request->title,
'slug' => Str::slug($request->title, '-'),
'category_id' => $request->category_id,
'description' => $request->description,
'weight' => $request->weight,
]);
//insert or update product size and price
if($request->product_sizes > 0) {
//delete array
$id = Arr::pluck($request->product_sizes, 'id');
$product->productSizes()->whereNotIn('id', $id)->delete();
foreach($request->product_sizes as $data) {
//check product size and price
$size = $product->productSizes()->where('product_id',
$product->id)->where('size', $data['size'])->first();
if($size) {
//update product size
$size->update([
'size' => $data['size'],
'price' => (int) $data['price'],

]);
} else {
//insert product size
$product->productSizes()->create([
'size' => $data['size'],
'price' => (int) $data['price']

]);
}



}
}
//redirect
return redirect()->route('account.products.index');
}

public function destroy($id)
{
//find product by ID
$product = Product::findOrFail($id);
//delete product
$product->delete();
//redirect
return redirect()->route('account.products.index');
}

public function storeImageProduct(Request $request)
{

$this->validate($request, [
'image' => 'required|mimes:png,jpg',
'color_id' => 'required',
]);
//get product by ID
$product = Product::findOrFail($request->product_id);
//get request file image
$image = $request->file('image');
//move to storage folder



$image->storeAs('public/products', $image->hashName());
//insert database
$product->productImages()->create([
'image' => $image->hashName(),
'color_id' => $request->color_id
]);
//return back
return redirect()->back();
}

public function destroyImage($id)
{
//find product image by ID
$product_image = ProductImage::findOrFail($id);
//remove image from server
Storage::disk('local')->delete('public/products/'.basename($product_image->image));
//delete image
$product_image->delete();
//redirect
return redirect()->back();
}
}

