import React, { useState } from "react";
import LayoutWeb from "../../../Layouts/Web";
import { Head, usePage } from "@inertiajs/react";
import FormatPrice from "../../../Utils/FormatPrice";
import axios from "axios";
import StoreCheckout from "./StoreCheckout";

export default function CheckoutIndex() {

    const { provinces, dataCarts } = usePage().props;

    const [provinceID, setProvinceID] = useState("");
    const [cityID, setCityID] = useState("");
    const [cities, setCities] = useState([]);
    const [address, setAddress] = useState("");

    const totalPrice = Number(dataCarts.price) || 0;

    // Get cities by province
    const getCityByProvince = async (province_id) => {
        setProvinceID(province_id);
        setCityID("");
        setCities([]);

        if (!province_id) return;

        try {
            const response = await axios.get(
                `/checkouts/cities?province_id=${province_id}`
            );
            setCities(response.data);
        } catch (error) {
            console.error("Failed to load cities:", error);
        }
    };

    return (
        <>
            <Head>
                <title>Checkouts - Geek Store</title>
            </Head>

            <LayoutWeb>
                <div className="container mt-5 mb-5">
                    <div className="row justify-content-center">
                        <div className="col-md-8">

                            {/* SHIPPING INFORMATION */}
                            <div className="card border-0 rounded-3 shadow-sm">
                                <div className="card-header">
                                    <i className="fa fa-shopping-cart"></i> Shipping Information
                                </div>

                                <div className="card-body">

                                    {/* Province */}
                                    <div className="mb-3">
                                        <label className="fw-bold mb-2">Province</label>
                                        <select
                                            className="form-select"
                                            value={provinceID}
                                            onChange={(e) => getCityByProvince(e.target.value)}
                                        >
                                            <option value="">-- Select Province --</option>
                                            {provinces.map((province) => (
                                                <option key={province.id} value={province.id}>
                                                    {province.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* City */}
                                    <div className="mb-3">
                                        <label className="fw-bold mb-2">City</label>
                                        <select
                                            className="form-select"
                                            value={cityID}
                                            onChange={(e) => setCityID(e.target.value)}
                                            disabled={!cities.length}
                                        >
                                            <option value="">-- Select City --</option>
                                            {cities.map((city) => (
                                                <option key={city.id} value={city.id}>
                                                    {city.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Address */}
                                    <div className="mb-3">
                                        <label className="fw-bold mb-2">Address</label>
                                        <textarea
                                            className="form-control"
                                            rows="3"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            placeholder="Full address"
                                        />
                                    </div>

                                </div>
                            </div>

                            {/* ORDER SUMMARY */}
                            <div className="card border-0 rounded-3 shadow-sm mt-3 mb-3">
                                <div className="card-body">
                                    <div className="table-responsive">
                                        <table className="table mb-0">
                                            <tbody>
                                                <tr>
                                                    <td style={{ width: "25%" }}>Total Orders</td>
                                                    <td style={{ width: "1%" }}>:</td>
                                                    <td>
                                                        <strong>
                                                            Rp. {FormatPrice(totalPrice)}
                                                        </strong>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>Grand Total</td>
                                                    <td>:</td>
                                                    <td>
                                                        <strong>
                                                            Rp. {FormatPrice(totalPrice)}
                                                        </strong>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* STORE CHECKOUT */}
                            <StoreCheckout
                                provinceID={provinceID}
                                cityID={cityID}
                                grandTotal={totalPrice}
                                address={address}
                            />

                        </div>
                    </div>
                </div>
            </LayoutWeb>
        </>
    );
}
