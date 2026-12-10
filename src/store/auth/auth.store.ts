
import { StateCreator, create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import { AuthStatus, Usuario } from "../../interfaces";
import { AuthService } from "../../services";
import Swal from "sweetalert2";





interface AuthState {

    status: AuthStatus;
    usuario?: Usuario;
    menuData?: any[];
    token?: string;

    startLoginUser: (correo:string, password:string) => Promise<boolean>;
    startCheckStatus: () => Promise<void>,
    startLogout: () => void,
    startTerminosCondiciones: () => void,
    startActualizarEstado: (usuario:any) => Boolean;
    startActualizarFoto: (img: File) => Promise<boolean>;
    startEditarPerfil: (usuario: Partial<Usuario>) => Promise<boolean>;
}




const storeApi: StateCreator<AuthState> = (set, get) => ({

    status: 'unauthorized',
    usuario: undefined,
    menuData: [],
    token: undefined,



    startLoginUser: async(correo:string, password:string) => {
        try {
            const { token, usuario, menu } = await AuthService.login(correo, password);
            set({ status: 'authorized', token, usuario, menuData: menu });
            return true;
        } catch (error:any) {
            set({status: 'unauthorized', token: undefined, usuario: undefined});
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startActualizarEstado: (usuario:any) => {
        try {
            if( usuario.id === get().usuario?.id) {
                set({ usuario });
            }
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startCheckStatus: async() => {
        if( !get().token ){ return get().startLogout() }

        try {
            const { token, usuario, menu } = await AuthService.checkStatus();
            set({ status: 'authorized', token, usuario, menuData: menu });
        } catch (error:any) {
            set({status: 'unauthorized', token: undefined, usuario: undefined});
        }
    },




    startTerminosCondiciones: async() => {
        try {
            const data = await AuthService.terminosCondiciones();
            set({ usuario: data });
            return true;
        } catch (error:any) {
            set({status: 'unauthorized', token: undefined, usuario: undefined});
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startActualizarFoto: async(img: File) => {
        try {
            const data = await AuthService.actualizarFoto(img);
            set({ usuario: data });
            Swal.fire('Exitoso', 'Foto actualizada', 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startEditarPerfil: async(usuario: Partial<Usuario>) => {
        try {
            const data = await AuthService.editarPerfil(usuario);
            set({ usuario: data });
            Swal.fire('Exitoso', 'Perfil editado', 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startLogout: () => {
        set({status: 'unauthorized', token: undefined, usuario: undefined});
    },



});




export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            storeApi,
            { name: 'auth-storage' }
        )
    )
)
