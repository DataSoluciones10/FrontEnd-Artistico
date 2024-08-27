

import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store";





export const PrivateRoute = () => {

    const authStatus = useAuthStore(state => state.status);


    if( authStatus === 'unauthorized' ) {
        return <Navigate to="/auth/login" />
    }

    return <Outlet /> 
}
