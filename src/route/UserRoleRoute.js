import { Navigate, Outlet } from "react-router-dom";
import {jwtDecode} from "jwt-decode";

const UserRoleRoute = ({ requiredRole }) => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    try {
        const payload = jwtDecode(token);
        const userRole = payload.role;
        if (requiredRole.includes(userRole)) {
            return <Outlet />;
        } else {
            return <Navigate to="/error/401" replace />;
        }
    } catch (error) {
        return <Navigate to="/login" replace />;
    }
};

export default UserRoleRoute;