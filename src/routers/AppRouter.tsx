

import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { AdminRoutes } from '../presentation/admin/router/AdminRoutes';
import { AuthRoutes } from '../presentation/auth/router/AuthRoute';
import { useAuthStore } from '../store';
// import { PublicRoute } from './PublicRoute';
// import { PrivateRoute } from './PrivateRoute';
import { CargandoScreen } from '../presentation/components';
import { CompetenciaRoutes } from '../presentation/admin/competencia/routes/CompetenciaRoutes';






export const AppRouter = () => {

  const authStatus = useAuthStore(state => state.status);
  const checkStatus = useAuthStore(state => state.startCheckStatus);



  useEffect(() => {
    checkStatus();
  }, [])



  if(authStatus === 'pending'){
      return(
          <CargandoScreen titulo="Cargando..." />
      )
  } 



    
    return (
        <Routes>
            {/* <Route element={<PublicRoute />} >
              <Route path="/auth/*" element={ <AuthRoutes /> } />
            </Route>


            <Route element={<PrivateRoute />} >
              <Route path="/admin/*" element={ <AdminRoutes /> } />
              <Route path="/competencia/*" element={ <CompetenciaRoutes /> } />
            </Route> */}

              <Route path="/auth/*" element={ <AuthRoutes /> } />
              <Route path="/admin/*" element={ <AdminRoutes /> } />
              <Route path="/competencia/*" element={ <CompetenciaRoutes /> } />



            <Route path="/*" element={ <Navigate to="/auth/" /> } />
        </Routes>
    )
}
