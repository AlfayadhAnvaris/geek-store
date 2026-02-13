import React from "react";
import LayoutWeb from "../../../Layouts/Web";
import { Head, usePage, Link } from "@inertiajs/react";
import Delete from "../../../Shared/Delete";
import FormatPrice from "../../../Utils/FormatPrice";

export default function CartIndex() {
    // props
    const { dataCarts, carts } = usePage().props;

    return (
        <>
            <Head>
                <title>
                    Carts - Geek Store - Where Developer Shopping
                </title>
            </Head>

            <LayoutWeb>
                <div className="container mt-80 mb-5">
                    <div className="fade-in">
                        <div className="row justify-content-center">
                            <div className="col-md-8">
                                {carts.length > 0 ? (
                                    <div className="row mb-2">
                                        <div className="col-md-12">
                                            <div className="card border-0 shadow-sm rounded-3 mb-3">
                                                <div className="card-body">
                                                    {carts.map((cart) => (
                                                        <div key={cart.id}>
                                                            <div className="row g-0">
                                                                <div className="col-4">
                                                                    <img
                                                                        src={cart.product_image}
                                                                        className="img-fluid rounded-3"
                                                                        alt={cart.product.title}
                                                                    />
                                                                </div>

                                                                <div className="col-8">
                                                                    <div className="card-body">
                                                                        <h4 className="card-title">
                                                                            {cart.product.title}
                                                                        </h4>

                                                                        <div className="row">
                                                                            <div className="col-6 col-md-3">
                                                                                <div>
                                                                                    Qty:{" "}
                                                                                    <strong>
                                                                                        {cart.qty}
                                                                                    </strong>
                                                                                </div>
                                                                                <div className="mt-3">
                                                                                    Size:{" "}
                                                                                    <strong>
                                                                                        {cart.size}
                                                                                    </strong>
                                                                                </div>
                                                                            </div>

                                                                            <div className="col-6 col-md-6">
                                                                                <div>
                                                                                    Color:{" "}
                                                                                    <img
                                                                                        src={cart.color_image}
                                                                                        width="20"
                                                                                        className="rounded-circle mb-1"
                                                                                        alt={cart.color}
                                                                                    />
                                                                                </div>
                                                                                <div className="mt-3">
                                                                                    Color Name:{" "}
                                                                                    <strong>
                                                                                        {cart.color}
                                                                                    </strong>
                                                                                </div>
                                                                            </div>

                                                                            <div className="col-12 col-md-3 text-end">
                                                                                <Delete
                                                                                    URL="/carts"
                                                                                    id={cart.id}
                                                                                />
                                                                            </div>
                                                                        </div>

                                                                        <hr />
                                                                        <h5>
                                                                            Rp.{" "}
                                                                            {FormatPrice(
                                                                                cart.price
                                                                            )}
                                                                        </h5>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <hr />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="card border-0 rounded-3 shadow-sm mt-4 mb-4">
                                        <div className="card-body text-center">
                                            <img
                                                src="/assets/images/shopping-cart.png"
                                                width="150"
                                                height="150"
                                                className="img-fluid mb-4"
                                                alt="Empty cart"
                                            />
                                            <h6>
                                                <strong>
                                                    Shopping Cart is Empty
                                                </strong>
                                            </h6>
                                        </div>
                                    </div>
                                )}

                                {/* Total */}
                                <div className="row mb-5">
                                    <div className="col-md-12">
                                        <div className="card border-0 rounded-3 shadow-sm">
                                            <div className="card-body">
                                                <h6 className="mb-0">
                                                    Total Orders:{" "}
                                                    <strong>
                                                        Rp.{" "}
                                                        {FormatPrice(
                                                            dataCarts?.price ?? 0
                                                        )}
                                                    </strong>
                                                </h6>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Checkout Button */}
                                    <div className="col-md-12 mt-4">
                                        {carts.length > 0 ? (
                                            <Link
                                                href="/checkouts"
                                                className="btn btn-success btn-md border-0 shadow rounded-3 w-100"
                                            >
                                                Next Payment{" "}
                                                <i className="fa fa-long-arrow-alt-right" />
                                            </Link>
                                        ) : (
                                            <button
                                                className="btn btn-success btn-md border-0 shadow rounded-3 w-100"
                                                disabled
                                            >
                                                Next Payment{" "}
                                                <i className="fa fa-long-arrow-alt-right" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutWeb>
        </>
    );
}
