import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"
import { Outlet } from "react-router"

export const AdminLayout = () => {
    return (
        <div className="bg-blue-500">
            {/* BreadCrum */}
            <CustomBreadcrumbs />
            <Outlet />
        </div>
    )
}
