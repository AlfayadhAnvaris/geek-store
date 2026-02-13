
import React from "react";
import { Head, usePage, Link } from "@inertiajs/react";
import Slider from "../../../Components/Slider";
import CardCategory from "../../../Shared/CardCategory";
import CardProduct from "../../../Shared/CardProduct";
import LayoutWeb from "../../../Layouts/Web";

export default function HomeIndex() {
  // destruct props dari Inertia
  const { sliders = [], categories = [], products = [] } = usePage().props;

  return (
    <>
      <Head>
        <title>Geek Store - Where Developer Shopping</title>
      </Head>

      <LayoutWeb>

        {/* Slider */}
        <Slider sliders={sliders} />

        <div className="container mt-4 mb-5">
          <div className="fade-in">

            {/* ================= CATEGORIES ================= */}
            <div className="row justify-content-between mb-3">
              <div className="col-md-6 col-6 text-start">
                <strong>Categories</strong>
              </div>
              <div className="col-md-6 col-6 text-end">
                <Link href="/categories" className="text-dark">
                  <strong>
                    See More <i className="fa fa-long-arrow-alt-right"></i>
                  </strong>
                </Link>
              </div>
            </div>

            <div className="row justify-content-center">
              {categories.length > 0 ? (
                categories
                  .filter(category => category?.slug)
                  .map((category, index) => (
                    <CardCategory
                      key={category.id ?? index}
                      category={category}
                    />
                  ))
              ) : (
                <p className="text-center text-muted">No categories available</p>
              )}
            </div>

            {/* ================= PRODUCTS ================= */}
            <div className="row justify-content-between mb-3 mt-4">
              <div className="col-md-6 col-6 text-start">
                <strong>Latest Products</strong>
              </div>
              <div className="col-md-6 col-6 text-end">
                <Link href="/products" className="text-dark">
                  <strong>
                    See More <i className="fa fa-long-arrow-alt-right"></i>
                  </strong>
                </Link>
              </div>
            </div>

            <div className="row mb-5">
              {products.length > 0 ? (
                products
                  .filter(product => product?.slug)
                  .map((product, index) => (
                    <CardProduct
                      key={product.id ?? index}
                      product={product}
                    />
                  ))
              ) : (
                <p className="text-center text-muted">No products available</p>
              )}
            </div>

          </div>
        </div>
      </LayoutWeb>
    </>
  );
}
