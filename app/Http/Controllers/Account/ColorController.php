<?php

namespace App\Http\Controllers\Account;

use App\Http\Controllers\Controller;
use App\Models\Color;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ColorController extends Controller
{
    public function index()
    {
        $colors = Color::when(request()->q, function ($query) {
            $query->where('name', 'like', '%' . request()->q . '%');
        })
        ->latest()
        ->paginate(5);

        $colors->appends(['q' => request()->q]);

        return inertia('Account/Colors/Index', [
            'colors' => $colors,
        ]);
    }

    public function create()
    {
        return inertia('Account/Colors/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'  => 'required',
            'image' => 'required|image|mimes:png,jpg,jpeg',
        ]);

        $image = $request->file('image');
        $image->storeAs('colors', $image->hashName(), 'public');

        Color::create([
            'name'  => $request->name,
            'image' => $image->hashName(),
        ]);

        return redirect()->route('account.colors.index');
    }

    public function edit($id)
    {
        $color = Color::findOrFail($id);

        return inertia('Account/Colors/Edit', [
            'color' => $color,
        ]);
    }

    public function update(Request $request, Color $color)
    {
        $request->validate([
            'name'  => 'required',
            'image' => 'nullable|image|mimes:png,jpg,jpeg',
        ]);

        $data = [
            'name' => $request->name,
        ];

        if ($request->hasFile('image')) {

            // delete old image
            Storage::disk('public')->delete('colors/' . $color->image);

            // upload new image
            $image = $request->file('image');
            $image->storeAs('colors', $image->hashName(), 'public');

            $data['image'] = $image->hashName();
        }

        $color->update($data);

        return redirect()->route('account.colors.index');
    }

    public function destroy($id)
    {
        $color = Color::findOrFail($id);

        Storage::disk('public')->delete('colors/' . $color->image);

        $color->delete();

        return redirect()->route('account.colors.index');
    }
}
