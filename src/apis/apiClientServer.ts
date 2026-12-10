
import axios from 'axios';
import { getEnvVariables } from '../helpers';
import { useAuthStore } from '../store';


const { VITE_APP_API_URL: url } = getEnvVariables();


export const apiClientServer = (endpoint: string) => {
    const instance = axios.create({
        baseURL: `${url}/${endpoint}`,
    });

    instance.interceptors.request.use((config) => {
        const token = useAuthStore.getState().token;

        if (token) { config.headers["Authorization"] = `Bearer ${token}`;}

        return config;
    });
    return instance;
};
