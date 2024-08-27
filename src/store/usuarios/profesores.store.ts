
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";

import { Usuario } from "../../interfaces";
import { ProfesoresService } from "../../services";

import Swal from "sweetalert2";







interface ProfesoresState {

    activeProfesor: Usuario | null;
    profesores: Usuario[];
    isLoadingProfesor: boolean;
    total: number;

    
    startMisProfesores: () => Promise<boolean>,
    adminAndProfesores: () => Promise<boolean>,
    startCrearProfesor: (usuario: Usuario) => Promise<boolean>,
    startUpdateProfesor: (profesor: Usuario) => Promise<boolean>,
}




const storeApi: StateCreator<ProfesoresState> = (set) => ({

    activeProfesor: null,
    profesores: [],
    isLoadingProfesor: false,
    total: 0,



    startMisProfesores: async() => {
        try {
            set({ isLoadingProfesor: true });
            const data = await ProfesoresService.listadoMisProfesores();
            set({ profesores: data.data, isLoadingProfesor: false });
            return true;
        } catch (error:any) {
            set({ isLoadingProfesor: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    adminAndProfesores: async() => {
        try {
            set({ isLoadingProfesor: true });
            const data = await ProfesoresService.listadoMisProfesoresAndYo();
            set({ profesores: data.data, isLoadingProfesor: false });
            return true;
        } catch (error:any) {
            set({ isLoadingProfesor: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    startCrearProfesor: async(profesor: Usuario) => {
        try {
            const data = await ProfesoresService.createProfesor(profesor);
            Swal.fire('Exitoso', 'Profesor Creado', 'success');
            set( state => ({ 
                profesores: [ data, ...state.profesores ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    startUpdateProfesor: async(profesor: Usuario) => {
        try {
            const data = await ProfesoresService.updateProfesor(profesor);
            Swal.fire('Exitoso', 'Profesor Actualizado', 'success');
            set( state => ({ 
                profesores: state.profesores.map( (c) => {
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



    // startUsuarioPorID: async(id: string) => {
    //     try {
    //         const data = await UsuariosService.usuarioPorID(id);
    //         set({ activeUsuario: data });
    //         return true;
    //     } catch (error:any) {
    //         Swal.fire('Error', error.message, 'error');
    //         return false;
    //     }
    // },





});






export const useProfesoresStore = create<ProfesoresState>()(
    devtools(
        storeApi
    )
)
