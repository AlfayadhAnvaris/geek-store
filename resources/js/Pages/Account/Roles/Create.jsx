// import react
import React, { useState } from "react";

// import layout
import LayoutAccount from "../../../Layouts/Account";

// import Head, usePage
import { Head, usePage } from "@inertiajs/react";

// import Inertia adapter
import { Inertia } from "@inertiajs/inertia";

// import Sweet Alert
import Swal from "sweetalert2";

export default function RoleCreate() {
    // destruct props
    const { errors, permissions } = usePage().props;

    // state
    const [name, setName] = useState("");
    const [permissionsData, setPermissionsData] = useState([]);

    // handle checkbox
    const handleCheckboxChange = (e) => {
        const value = e.target.value;

        setPermissionsData((prev) =>
            prev.includes(value)
                ? prev.filter((item) => item !== value) // uncheck
                : [...prev, value] // check
        );
    };

    // submit
    const storeRole = (e) => {
        e.preventDefault();

        Inertia.post(
            "/account/roles",
            {
                name,
                permissions: permissionsData,
            },
            {
                onSuccess: () => {
                    Swal.fire({
                        title: "Success!",
                        text: "Data saved successfully!",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                },
            }
        );
    };

    return (
        <>
            <Head>
                <title>Create Roles - Geek Store</title>
            </Head>

            <LayoutAccount>
                <div className="row mt-4">
                    <div className="col-12">
                        <div className="card border-0 rounded shadow-sm border-top-success">
                            <div className="card-header">
                                <strong>
                                    <i className="fa fa-shield-alt me-2"></i>
                                    Add New Role
                                </strong>
                            </div>

                            <div className="card-body">
                                <form onSubmit={storeRole}>
                                    {/* ROLE NAME */}
                                    <div className="mb-3">
                                        <label className="form-label fw-bold">
                                            Role Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            placeholder="Enter Role Name"
                                        />
                                    </div>

                                    {errors.name && (
                                        <div className="alert alert-danger">
                                            {errors.name}
                                        </div>
                                    )}

                                    <hr />

                                    {/* PERMISSIONS */}
                                    <div className="mb-3">
                                        <label className="fw-bold mb-2 d-block">
                                            Permissions
                                        </label>

                                        {permissions.map((permission) => (
                                            <div
                                                className="form-check form-check-inline"
                                                key={permission.id}
                                            >
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    value={permission.name}
                                                    id={`check-${permission.id}`}
                                                    onChange={
                                                        handleCheckboxChange
                                                    }
                                                />
                                                <label
                                                    className="form-check-label"
                                                    htmlFor={`check-${permission.id}`}
                                                >
                                                    {permission.name}
                                                </label>
                                            </div>
                                        ))}

                                        {errors.permissions && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.permissions}
                                            </div>
                                        )}
                                    </div>

                                    {/* BUTTON */}
                                    <div>
                                        <button
                                            type="submit"
                                            className="btn btn-success me-2"
                                        >
                                            <i className="fa fa-save me-1"></i>
                                            Save
                                        </button>
                                        <button
                                            type="reset"
                                            className="btn btn-warning"
                                        >
                                            <i className="fa fa-redo me-1"></i>
                                            Reset
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutAccount>
        </>
    );
}
