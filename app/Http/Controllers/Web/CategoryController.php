<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
{
//get categories
$categories = Category::latest()->paginate(12);
//render inertia
return inertia('Web/Categories/Index', [
'categories' => $categories
]);


}

public function show($slug)
{
//get category
$category = Category::where('slug',
$slug)->with('products.productImages.color',
'products.productSizes')->firstOrFail();
//render inertia
return inertia('Web/Categories/Show', [
'category' => $category
]);
}
}

