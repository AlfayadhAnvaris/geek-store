import { usePage } from "@inertiajs/react";

export default function hasAnyPermission(permissions) {
    const { auth } = usePage().props;

    if (!auth || !auth.permissions) {
        return false;
    }

    return permissions.some(permission =>
        auth.permissions.includes(permission)
    );
}
