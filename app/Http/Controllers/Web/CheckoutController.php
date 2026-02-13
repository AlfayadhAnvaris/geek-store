<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\City;
use App\Models\Province;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    // Show checkout page
    public function index()
    {
        if (Cart::where('user_id', auth()->id())->count() === 0) {
            return redirect()->route('web.carts.index');
        }

        return inertia('Web/Checkouts/Index', [
            'provinces' => Province::all(),
            'dataCarts' => [
                'price' => Cart::where('user_id', auth()->id())->sum('price'),
                'weight' => Cart::where('user_id', auth()->id())->sum('weight'),
            ],
        ]);
    }

    // Get cities by province
    public function getCities(Request $request)
    {
        return response()->json(
            City::where('province_id', $request->province_id)->get()
        );
    }

    // Store checkout & create transaction + payment
    public function store(Request $request)
{
    $request->validate([
        'province_id' => 'required|exists:provinces,id',
        'city_id'     => 'required|exists:cities,id',
        'address'     => 'required|string',
    ]);

    \Midtrans\Config::$serverKey = config('midtrans.server_key');
    \Midtrans\Config::$isProduction = config('midtrans.is_production');
    \Midtrans\Config::$isSanitized = true;
    \Midtrans\Config::$is3ds = true;

    $merchantOrderId = 'INV-' . time();
    $totalPrice = Cart::where('user_id', auth()->id())->sum('price');

    DB::beginTransaction();

    try {

        // CREATE TRANSACTION
        $transaction = Transaction::create([
            'invoice'     => $merchantOrderId,
            'user_id'     => auth()->id(),
            'province_id' => $request->province_id,
            'city_id'     => $request->city_id,
            'grand_total' => $totalPrice,
            'address'     => $request->address,
            'status'      => 'UNPAID',
        ]);

        $itemDetails = [];
        $carts = Cart::with('product')
            ->where('user_id', auth()->id())
            ->get();

        foreach ($carts as $cart) {

            $transaction->transactionDetails()->create([
                'transaction_id' => $transaction->id,
                'product_id'     => $cart->product->id,
                'qty'            => $cart->qty,
                'price'          => $cart->price,
            ]);

            $itemDetails[] = [
                'id'       => $cart->product->id,
                'price'    => (int)$cart->price,
                'quantity' => $cart->qty,
                'name'     => $cart->product->title,
            ];
        }

        // CLEAR CART
        Cart::where('user_id', auth()->id())->delete();

        // SNAP PARAMS
        $params = [
            'transaction_details' => [
                'order_id' => $merchantOrderId,
                'gross_amount' => (int)$totalPrice,
            ],
            'item_details' => $itemDetails,
            'customer_details' => [
                'first_name' => auth()->user()->name,
                'email'      => auth()->user()->email,
            ],
        ];

        $snapToken = \Midtrans\Snap::getSnapToken($params);

        DB::commit();

        return response()->json([
            'snap_token' => $snapToken,
        ]);

    } catch (\Exception $e) {

        DB::rollBack();
        return response()->json([
            'message' => $e->getMessage()
        ], 500);
    }
}

}
  