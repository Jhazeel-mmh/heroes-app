import { Link, useLocation } from "react-router"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SlashIcon } from "lucide-react";

export const CustomBreadcrumbs = () => {
    const location = useLocation();


    console.log(location.pathname);

    if (location.pathname === '/') {
        return (
            <Breadcrumb className="my-5">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link to='/'>Home</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator>
                        <SlashIcon />
                    </BreadcrumbSeparator>
                </BreadcrumbList>
            </Breadcrumb>
        );
    }

    const paths = location.pathname.split('/');

    return (
        <Breadcrumb className="my-5">
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link to='/'>Home</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>

                {
                    paths.map((path, index) => {
                        return (
                            <>
                                <BreadcrumbItem key={path}>
                                    <BreadcrumbLink asChild key={path}>
                                        <Link to={`${paths[index - 1]}` + `/${path}`}>{path}</Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                {(index + 1 !== paths.length &&
                                    <BreadcrumbSeparator>
                                        <SlashIcon />
                                    </BreadcrumbSeparator>
                                )}
                            </>
                        )
                    })
                }
            </BreadcrumbList>
        </Breadcrumb>
    )
}
