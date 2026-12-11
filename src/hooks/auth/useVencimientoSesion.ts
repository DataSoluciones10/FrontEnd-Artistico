
import { useEffect } from 'react';
import { cerrarSesionExpirada } from '../../apis/apiClientServer';
import { useAuthStore } from '../../store';


// Fecha de vencimiento (ms) que trae el token en `exp`; null si no se puede leer
const vencimientoToken = (token: string): number | null => {
    try {
        const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const { exp } = JSON.parse(atob(payload));
        return typeof exp === 'number' ? exp * 1000 : null;
    } catch {
        return null;
    }
};


// Cierra la sesión justo cuando vence el token, aunque el usuario no haga nada
export const useVencimientoSesion = () => {
    const token = useAuthStore(state => state.token);

    useEffect(() => {
        if( !token ) return;
        const vence = vencimientoToken(token);
        if( !vence ) return;

        const revisar = () => { if( Date.now() >= vence ) cerrarSesionExpirada(); };

        // setTimeout no acepta más de ~24 días; los navegadores atrasan timers en pestañas dormidas: por eso también se revisa al volver
        const timer = setTimeout(revisar, Math.min(Math.max(vence - Date.now(), 0), 2_000_000_000));
        document.addEventListener('visibilitychange', revisar);
        window.addEventListener('focus', revisar);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', revisar);
            window.removeEventListener('focus', revisar);
        };
    }, [token]);
};
