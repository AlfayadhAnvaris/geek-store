// resources/js/Shared/CardCategory.jsx

import React from "react";
import { Link } from "@inertiajs/react";

export default function CardCategory({ category }) {
    // proteksi wajib
    if (!category || !category.slug) return null;

    return (
        <div className="col-md-3 col-6 mb-4">
            <Link
                href={`/categories/${category.slug}`}
                className="text-dark text-decoration-none"
            >
                <div className="card border-0 shadow-sm rounded-3 h-100 text-center p-3">
                    <strong>{category.name}</strong>
                </div>
            </Link>
        </div>
    );
}
