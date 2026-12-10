
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from "./routers";
import { AppTheme } from "./theme"
import { useAuthStore, useSocketStore } from './store';



export const App = () => {


    const usuario = useAuthStore(state => state.usuario);
    const { conectarSocket, desconectarSocket } = useSocketStore();


    
    useEffect(() => {
        if( usuario ) {
            conectarSocket();
        }
    }, [usuario]);



    useEffect(() => {
        if( !usuario ) {
            desconectarSocket();
        }
    }, [usuario]);




    return (
        <AppTheme>
            <BrowserRouter future={{ v7_startTransition:true, v7_relativeSplatPath:true }}>
                <AppRouter />
            </BrowserRouter>
        </AppTheme>
    )
}
