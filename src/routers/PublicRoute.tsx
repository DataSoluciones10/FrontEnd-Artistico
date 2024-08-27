

import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store";





export const PublicRoute = () => {


    const authStatus = useAuthStore(state => state.status);


    if( authStatus === 'authorized') {
        return <Navigate to="/admin" />
    }
    
    return <Outlet /> 

}
