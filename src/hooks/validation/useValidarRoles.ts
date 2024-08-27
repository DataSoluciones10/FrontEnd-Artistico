import { useAuthStore } from "../../store";





export const useValidarRoles = () => {

    
    const usuario = useAuthStore(state => state.usuario);
    const admin = ['SUPER_ROL', 'ADMIN_ROL'];
    const director = ['DIRECTOR_ROL', 'SUPER_ROL'];




    const isAdminRol = () => {
        return admin.includes(usuario?.rol?.nombre)
    }


    const isDirectorRol = () => {
        return director.includes(usuario?.rol?.nombre)
    }



    

    return {
        isAdminRol,
        isDirectorRol,
    }


}
