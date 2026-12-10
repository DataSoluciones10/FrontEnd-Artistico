





export const getEnvVariables = () => {
    return {
        VITE_APP_TAMANIO_DRAWER: import.meta.env.VITE_APP_TAMANIO_DRAWER,
        VITE_APP_PAGINADO: import.meta.env.VITE_APP_PAGINADO,
        VITE_APP_HEADER: import.meta.env.VITE_APP_HEADER,
        VITE_APP_HEADER_STIKY: import.meta.env.VITE_APP_HEADER_STIKY,
        VITE_APP_API_URL: import.meta.env.VITE_APP_API_URL,
        VITE_APP_URL_SOCKET: import.meta.env.VITE_APP_URL_SOCKET,
        
    }
}