
import { iconos } from "../../data";
import { useAuthStore } from "../../store";




export const useSettingData = () => {

    const startLogout = useAuthStore(state => state.startLogout);

    
    const handleLogout = () => {
        startLogout();
    }



    const settings = [ 
        { title: 'Editar Perfil', action: handleLogout, icon: iconos['persona'] },
        { title: 'Mi Bandeja de Entrada', action: handleLogout, icon: iconos['tareas'] },
        { title: 'Tarea', action: handleLogout, icon: iconos['comentario'] },
        { title: 'Charlas', action: handleLogout, icon: iconos['email'] },
        { title: 'Cerrar sesión', action: handleLogout, icon: iconos['config'] },
    ];



    return {
        settings,

        handleLogout,
    }


}





