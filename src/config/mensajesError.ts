

// Convierte un error de axios en un mensaje claro para el usuario
export const mensajesError = (error: any): string => {
    if( !error.response ) return 'Sin conexión. Verifica tu red e intenta de nuevo.';

    let data = error.response.data;
    // 2. Las descargas (responseType 'arraybuffer') traen el error en bytes: pasarlo a JSON
    if( data instanceof ArrayBuffer ){
        try { data = JSON.parse(new TextDecoder().decode(data));
        } catch { data = null; }
    }

    // 3. Mensaje del back: `msg` directo o el primero de express-validator
    return data?.msg ?? data?.errors?.[0]?.msg ?? 'Ocurrió un error inesperado.';
};

