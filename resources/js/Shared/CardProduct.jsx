// resources/js/Shared/CardProduct.jsx

import React from "react";
import { Link } from "@inertiajs/react";
import FormatPrice from "../Utils/FormatPrice";

export default function CardProduct({ product }) {

    if (!product || !product.slug) return null;

    const images = product.product_images ?? [];
    const sizes = product.product_sizes ?? [];

    return (
        <div className="col-md-6 col-6 mb-4">
            <Link
                href={`/products/${product.slug}`}
                className="text-dark text-decoration-none"
            >
                <div className="card border-0 h-100 rounded-3 shadow-sm product">
                    <div className="card-image">
                        <img
                            src={
                                images.length > 0
                                    ? images[0].image
                                    : "/assets/images/image.png"
                            }
                            className="w-100 rounded-top"
                        />
                    </div>

                    <div className="card-body h-100">
                        <h6 className="card-title text-center">
                            {product.title}
                        </h6>

                        {images.length > 0 && (
                            <div className="colors mt-3">
                                <i>Available Colors</i>
                                <div className="mt-2">
                                    {images.map((img, index) => (
                                        <img
                                            key={index}
                                            src={img.color?.image}
                                            width="20"
                                            className="rounded-circle me-2 shadow-sm"
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {sizes.length > 0 && (
                        <div className="card-footer">
                            <strong>
                                Rp. {FormatPrice(sizes[0].price)}
                            </strong>
                        </div>
                    )}
                </div>
            </Link>
        </div>
    );
}
