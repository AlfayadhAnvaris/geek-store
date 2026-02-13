// import React
import React, { useState } from "react";

// import bootstrap component
import { NavDropdown } from "react-bootstrap";

// import inertia hooks
import { usePage, router } from "@inertiajs/react";

// import Sidebar
import Sidebar from "../Components/Sidebar";

export default function LayoutAccount({ children }) {

    // get auth from inertia props
    const { auth } = usePage().props;

    // sidebar toggle state
    const [sidebarToggle, setSidebarToggle] = useState(false);

    // toggle sidebar handler
    const sidebarToggleHandler = (e) => {
        e.preventDefault();

        document.body.classList.toggle("sb-sidenav-toggled");
        setSidebarToggle(!sidebarToggle);
    };

    // logout handler
    const logoutHandler = (e) => {
        e.preventDefault();
        router.post("/logout");
    };

    return (
        <>
            <div className="d-flex" id="wrapper">
                {/* Sidebar */}
                <div className="bg-sidebar" id="sidebar-wrapper">
                    <div className="sidebar-heading bg-light text-center">
                        <img src="/assets/images/logo.png" width="23" alt="Logo" />
                        <strong> GEEK</strong> <small>STORE</small>
                    </div>

                    <Sidebar />
                </div>

                {/* Page Content */}
                <div id="page-content-wrapper">
                    <nav className="navbar navbar-expand-lg navbar-light bg-light">
                        <div className="container">
                            <button
                                className="btn btn-success-dark"
                                onClick={sidebarToggleHandler}
                            >
                                <i className="fa fa-list-ul"></i>
                            </button>

                            <div className="collapse navbar-collapse">
                                <ul className="navbar-nav ms-auto mt-2 mt-lg-0">

                                    {auth?.user && (
                                        <NavDropdown
                                            title={auth.user.name}
                                            className="fw-bold"
                                            id="basic-nav-dropdown"
                                        >
                                            <NavDropdown.Item onClick={logoutHandler}>
                                                <i className="fa fa-sign-out-alt me-2"></i>
                                                Logout
                                            </NavDropdown.Item>
                                        </NavDropdown>
                                    )}

                                </ul>
                            </div>
                        </div>
                    </nav>

                    <div className="container-fluid">
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}
