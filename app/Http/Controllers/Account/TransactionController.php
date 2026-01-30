<?php

namespace App\Http\Controllers\Account;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
      public function __construct()
    {
        $this->middleware('auth');
    }

    public function index()
    {
        $user = auth()->user();

        $transactions = Transaction::with('user')
            ->when(request()->q, function ($query) {
                $query->where('invoice', 'like', '%' . request()->q . '%');
            })
            ->when(! $user->hasRole('admin'), function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })
            ->latest()
            ->paginate(5);

        return inertia('Account/Transactions/Index', [
            'transactions' => $transactions,
        ]);
    }


public function show($invoice)
{
//get detail transaction by "reference"
$transaction = Transaction::with('transactionDetails.product',
'user', 'province', 'city')->where('invoice', $invoice)->first();
//return inertia
return inertia('Account/Transactions/Show', [

'transaction' => $transaction,
]);
}
}
