import axios from 'axios';
import Swal from 'sweetalert2';
import { getEnvVariables } from '../helpers';
import { useAuthStore } from '../store';


const { VITE_APP_API_URL: url } = getEnvVariables();


// Token vencido o inválido (401): cerrar sesión una sola vez aunque fallen varias peticiones a la vez
export const cerrarSesionExpirada = (msg?: string) => {
    const { token, status, startLogout } = useAuthStore.getState();
    if( !token ) return;

    startLogout();
    if( status === 'authorized' ){
        Swal.fire('Sesión expirada', msg ?? 'Por favor, inicia sesión nuevamente.', 'warning');
    }
};


export const apiClientServer = (endpoint: string) => {
    const instance = axios.create({
        baseURL: `${url}/${endpoint}`,
    });

    instance.interceptors.request.use((config) => {
        const token = useAuthStore.getState().token;

        if (token) { config.headers["Authorization"] = `Bearer ${token}`;}

        return config;
    });

    instance.interceptors.response.use(
        (response) => response,
        (error) => {
            const esLogin = endpoint === 'auth' && error.config?.url === '/login';
            if( error.response?.status === 401 && !esLogin ) cerrarSesionExpirada(error.response.data?.msg);
            return Promise.reject(error);
        }
    );
    return instance;
};
