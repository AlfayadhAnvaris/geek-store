import React, { useState } from "react";
import LayoutWeb from "../../../Layouts/Web";
import { Head, usePage } from "@inertiajs/react";
import FormatPrice from "../../../Utils/FormatPrice";
import AddTocart from "./AddToCart";

export default function ProductShow() {
    // props
    const { product } = usePage().props;

    // state
    const [productImage, setProductImage] = useState(
        product.product_images[0].image
    );
    const [color, setColor] = useState(
        product.product_images[0].color.name
    );
    const [colorImage, setColorImage] = useState(
        product.product_images[0].color.image
    );
    const [size, setSize] = useState(
        product.product_sizes[0].size
    );
    const [price, setPrice] = useState(
        product.product_sizes[0].price
    );

    // handlers
    const changeImage = (item) => {
        setProductImage(item.image);
        setColor(item.color.name);
        setColorImage(item.color.image);
    };

    const changeSizeAndPrice = (size, price) => {
        setSize(size);
        setPrice(price);
    };

    return (
        <>
            <Head>
                <title>
                    {`${product.title} - Geek Store - Where Developer Shopping`}
                </title>
            </Head>

            <LayoutWeb>
                <div className="container mt-55 mb-5">
                    <div className="fade-in">
                        <div className="row justify-content-center">
                            <div className="col-md-8">
                                {/* Product Image */}
                                <div className="card border-0 bg-gray rounded-0 shadow-sm pt-2 mb-0">
                                    <div className="card-body text-center">
                                        <img
                                            src={productImage}
                                            width="300"
                                            className="rounded-3"
                                            alt={product.title}
                                        />
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="card border-0 rounded-top-none rounded shadow-sm mt-0 mb-3">
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-6 text-start">
                                                <h5>{product.title}</h5>
                                            </div>
                                            <div className="col-6 text-end">
                                                <h5>
                                                    Rp. {FormatPrice(price)}
                                                </h5>
                                            </div>
                                        </div>

                                        {/* Colors */}
                                        <div className="colors mt-4">
                                            <i>Colors</i>
                                            <div className="mt-2">
                                                {product.product_images.map(
                                                    (item, index) => (
                                                        <button
                                                            key={index}
                                                            onClick={() =>
                                                                changeImage(item)
                                                            }
                                                            className="btn btn-transparent btn-sm me-2 border-0"
                                                        >
                                                            <img
                                                                src={
                                                                    item.color
                                                                        .image
                                                                }
                                                                width="20"
                                                                className="rounded-circle shadow-sm"
                                                                alt={
                                                                    item.color
                                                                        .name
                                                                }
                                                            />
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        <hr />

                                        {/* Sizes */}
                                        <div className="sizes mt-4">
                                            <i>Sizes</i>
                                            <div className="mt-2">
                                                {product.product_sizes.map(
                                                    (item, index) => (
                                                        <button
                                                            key={index}
                                                            onClick={() =>
                                                                changeSizeAndPrice(
                                                                    item.size,
                                                                    item.price
                                                                )
                                                            }
                                                            className="btn btn-success btn-sm me-2 border-0 shadow-sm"
                                                        >
                                                            {item.size}
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="card border-0 rounded shadow-sm mb-5">
                                    <div className="card-body">
                                        <h5>Description</h5>
                                        <hr />
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: product.description,
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Add To Cart */}
                                <AddTocart
                                    product_id={product.id}
                                    productImage={productImage}
                                    color={color}
                                    colorImage={colorImage}
                                    size={size}
                                    price={price}
                                    weight={product.weight}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutWeb>
        </>
    );
}
