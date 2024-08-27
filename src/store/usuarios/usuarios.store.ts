
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { Usuario } from "../../interfaces";
import { UsuariosService } from "../../services";
import { useAuthStore } from "../auth/auth.store";

import Swal from "sweetalert2";






interface UsuariosState {

    activeUsuario: any;
    usuarios: Usuario[];
    isLoadingUsuario: boolean,
    total: number;
    
    startListadoUsuarios: () => Promise<boolean>,
    startCrearUsuario: (usuario: Usuario) => Promise<boolean>,
    startUsuarioPorID: (id:string) => Promise<boolean>,
    startUpdateUsuario: (usuario: Usuario) => Promise<boolean>,
    infoActiveUsuario: (user:any) => void,
    clearListUser: () => void,
    startListUserTipo: (tipo:string) => Promise<boolean>,
}




const storeApi: StateCreator<UsuariosState> = (set) => ({

    activeUsuario: null,
    usuarios: [],
    isLoadingUsuario: false,
    total: 0,



    infoActiveUsuario: async(info) => {
        set({ activeUsuario: info });
    },



    clearListUser: () => {
        set({ usuarios: [] });
    },



    startListadoUsuarios: async() => {
        set({ isLoadingUsuario: true });
        try {
            const data = await UsuariosService.listadoUsuarios();
            set({ usuarios: data.data, isLoadingUsuario: false, total: data.total });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            set({ isLoadingUsuario: false });
            return false;
        }
    },



    startListUserTipo: async(tipo) => {
        try {
            const data = await UsuariosService.listadoUserTipo(tipo);
            set({ usuarios: data, isLoadingUsuario: false });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            set({ isLoadingUsuario: false });
            return false;
        }
    },



    startCrearUsuario: async(user: Usuario) => {
        try {
            const data = await UsuariosService.createUsuario(user);
            Swal.fire('Exitoso', 'Usuario Creado', 'success');
            set( state => ({ 
                usuarios: [ data, ...state.usuarios ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startUsuarioPorID: async(id: string) => {
        try {
            const data = await UsuariosService.usuarioPorID(id);
            set({ activeUsuario: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startUpdateUsuario: async(usuario: Usuario) => {
        try {
            const data = await UsuariosService.updateUsuario(usuario);
            useAuthStore.getState().startActualizarEstado(data);
            Swal.fire('Exitoso', 'Usuario Actualizado', 'success');
            set( state => ({ 
                usuarios: state.usuarios.map( (c) => {
                    if(c.id === data.id){
                        return data
                    }
                    return c
                })
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


});






export const useUsuariosStore = create<UsuariosState>()(
    devtools(
        storeApi
    )
)
