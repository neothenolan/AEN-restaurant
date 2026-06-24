import {Navigate} from "react-router-dom"; import {useAdmin} from "../context/AdminAuthContext";
export default function AdminProtectedRoute({children}){return useAdmin().isAdmin?children:<Navigate to="/admin-login" replace/>}
