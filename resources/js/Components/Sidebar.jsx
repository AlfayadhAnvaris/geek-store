    // import React
    import React from "react";

    // import permissions
    import hasAnyPermission from "../Utils/Permissions";

    // import Link and usePage
    import { Link, usePage } from "@inertiajs/react";

    export default function Sidebar() {

        // destruct url from props
        const { url } = usePage();

        const baseClass =
            "list-group-item list-group-item-action list-group-item-light p-3";

        const activeClass = `active ${baseClass}`;

        return (
            <>
                <div className="list-group list-group-flush">

                    {hasAnyPermission(["dashboard.index"]) && (
                        <Link
                            href="/account/dashboard"
                            className={
                                url.startsWith("/account/dashboard")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-tachometer-alt me-2"></i>
                            Dashboard
                        </Link>
                    )}

                    {hasAnyPermission(["colors.index"]) && (
                        <Link
                            href="/account/colors"
                            className={
                                url.startsWith("/account/colors")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-palette me-2"></i>
                            Colors
                        </Link>
                    )}

                    {hasAnyPermission(["categories.index"]) && (
                        <Link
                            href="/account/categories"
                            className={
                                url.startsWith("/account/categories")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-folder me-2"></i>
                            Categories
                        </Link>
                    )}

                    {hasAnyPermission(["products.index"]) && (
                        <Link
                            href="/account/products"
                            className={
                                url.startsWith("/account/products")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-shopping-bag me-2"></i>
                            Products
                        </Link>
                    )}

                    {hasAnyPermission(["transactions.index"]) && (
                        <Link
                            href="/account/transactions"
                            className={
                                url.startsWith("/account/transactions")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-shopping-cart me-2"></i>
                            Transactions
                        </Link>
                    )}

                    {hasAnyPermission(["sliders.index"]) && (
                        <Link
                            href="/account/sliders"
                            className={
                                url.startsWith("/account/sliders")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-images me-2"></i>
                            Sliders
                        </Link>
                    )}

                    {hasAnyPermission(["roles.index"]) && (
                        <Link
                            href="/account/roles"
                            className={
                                url.startsWith("/account/roles")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-shield-alt me-2"></i>
                            Roles
                        </Link>
                    )}

                    {hasAnyPermission(["permissions.index"]) && (
                        <Link
                            href="/account/permissions"
                            className={
                                url.startsWith("/account/permissions")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-key me-2"></i>
                            Permissions
                        </Link>
                    )}

                    {hasAnyPermission(["users.index"]) && (
                        <Link
                            href="/account/users"
                            className={
                                url.startsWith("/account/users")
                                    ? activeClass
                                    : baseClass
                            }
                        >
                            <i className="fa fa-users me-2"></i>
                            Users
                        </Link>
                    )}

                </div>
            </>
        );
    }
