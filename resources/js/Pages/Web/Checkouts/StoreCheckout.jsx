import React from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function StoreCheckout({ provinceID, cityID, address }) {

    const storeCheckout = async () => {

        // Validasi sederhana
        if (!provinceID || !cityID || !address) {
            Swal.fire({
                title: "Oops!",
                text: "Please complete all shipping information.",
                icon: "warning",
            });
            return;
        }

        try {

            // Request snap token ke backend
            const response = await axios.post("/checkouts", {
                province_id: provinceID,
                city_id: cityID,
                address: address,
            });

            const snapToken = response.data.snap_token;

            // Panggil Midtrans Snap Popup
            window.snap.pay(snapToken, {

                onSuccess: function () {
                    Swal.fire({
                        title: "Success!",
                        text: "Payment successful!",
                        icon: "success",
                    }).then(() => {
                        window.location.href = "/account/transactions";
                    });
                },

                onPending: function () {
                    Swal.fire({
                        title: "Pending",
                        text: "Waiting for your payment.",
                        icon: "info",
                    });
                },

                onError: function () {
                    Swal.fire({
                        title: "Error",
                        text: "Payment failed.",
                        icon: "error",
                    });
                },

                onClose: function () {
                    Swal.fire({
                        title: "Cancelled",
                        text: "You closed the payment popup.",
                        icon: "warning",
                    });
                }

            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                title: "Error!",
                text: "Checkout failed. Please try again.",
                icon: "error",
            });
        }
    };

    return (
        <button
            onClick={storeCheckout}
            className="btn btn-success btn-md border-0 shadow rounded-3 w-100 mb-5"
            disabled={!provinceID || !cityID || !address}
        >
            BAYAR SEKARANG
        </button>
    );
}
