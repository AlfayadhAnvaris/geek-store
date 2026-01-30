// import react
import React from "react";

// import layout
import LayoutAccount from "@/Layouts/Account";

// import inertia
import { Head, usePage } from "@inertiajs/inertia-react";

// import format price
import FormatPrice from "@/Utils/FormatPrice";

export default function TransactionShow() {
    const { transaction } = usePage().props;

    return (
        <>
            <Head title="Detail Transaction - Geek Store" />

            <LayoutAccount>
                <div className="row mt-4 mb-4">
                    <div className="col-12">
                        <div className="card border-0 rounded shadow-sm border-top-success">
                            <div className="card-header">
                                <strong>
                                    <i className="fa fa-shopping-cart"></i>{" "}
                                    Detail Transaction
                                </strong>
                            </div>

                            <div className="card-body">
                                <table className="table table-bordered">
                                    <tbody>
                                        <tr>
                                            <td width="25%">NO. INVOICE</td>
                                            <td width="1%">:</td>
                                            <td>{transaction.invoice}</td>
                                        </tr>

                                        <tr>
                                            <td>FULL NAME</td>
                                            <td>:</td>
                                            <td>{transaction.user.name}</td>
                                        </tr>

                                        <tr>
                                            <td>COURIER / SERVICE / COST</td>
                                            <td>:</td>
                                            <td>
                                                {transaction.courier_name} /{" "}
                                                {transaction.courier_service} /
                                                Rp{" "}
                                                {FormatPrice(
                                                    transaction.courier_cost
                                                )}
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>CITY</td>
                                            <td>:</td>
                                            <td>{transaction.city.name}</td>
                                        </tr>

                                        <tr>
                                            <td>PROVINCE</td>
                                            <td>:</td>
                                            <td>{transaction.province.name}</td>
                                        </tr>

                                        <tr>
                                            <td>ADDRESS</td>
                                            <td>:</td>
                                            <td>{transaction.address}</td>
                                        </tr>

                                        <tr>
                                            <td>GRAND TOTAL</td>
                                            <td>:</td>
                                            <td>
                                                Rp{" "}
                                                {FormatPrice(
                                                    transaction.grand_total
                                                )}
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>STATUS</td>
                                            <td>:</td>
                                            <td>
                                                {transaction.status ===
                                                    "UNPAID" && (
                                                    <a
                                                        href={`https://app-sandbox.duitku.com/redirect_checkout?reference=${transaction.reference}&lang=id`}
                                                        className="btn btn-success btn-sm"
                                                    >
                                                        PAY NOW
                                                    </a>
                                                )}

                                                {transaction.status ===
                                                    "PAID" && (
                                                    <span className="btn btn-sm btn-success">
                                                        <i className="fa fa-check-circle"></i>{" "}
                                                        PAID
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutAccount>
        </>
    );
}
