
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";

import { Deportista, FormDeportista } from "../../interfaces";
import { DeportistasService } from "../../services";

import Swal from "sweetalert2";






interface DeportistasState {

    activeDeportista: Deportista | null;
    deportistas: Deportista[];
    isLoadingDeportista: boolean;
    total: number;

    
    startDeportistaPorID: (id:string) => Promise<boolean>,
    startCrearDeportista: (usuario: any) => Promise<boolean>,
    startCrearDeportistaExcel: (archivo: any) => Promise<boolean>,
    clearActiveDeportista: () => void,
    startUpdateDeportista: (usuario: FormDeportista) => Promise<boolean>,
    startTotalDeportistas: (total: number) => void,
}




const storeApi: StateCreator<DeportistasState> = (set) => ({

    activeDeportista: null,
    deportistas: [],
    isLoadingDeportista: false,
    total: 0,



    startDeportistaPorID: async(id: string) => {
        try {
            const data = await DeportistasService.deportistaPorID(id);
            set({ activeDeportista: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    clearActiveDeportista: async() => {
        set({ activeDeportista: null });
    },

    

    startTotalDeportistas: (total:number) => {
        set({ total });
    },




    startCrearDeportista: async(deportista: FormDeportista) => {
        try {
            const data = await DeportistasService.createDeportista(deportista);
            Swal.fire('Exitoso', 'Deportista Creado', 'success');
            set( state => ({ 
                deportistas: [ data, ...state.deportistas ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startCrearDeportistaExcel: async(deportistas: any) => {
        try {
            const data = await DeportistasService.createDeportistaPorExcel(deportistas);
            Swal.fire('Exitoso', 'Deportistas Creados', 'success');
            set( state => ({ 
                deportistas: [ ...data, ...state.deportistas ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startUpdateDeportista: async(usuario: FormDeportista) => {
        try {
            const data = await DeportistasService.updateDeportista(usuario);
            Swal.fire('Exitoso', 'Deportista Actualizado', 'success');
            set( state => ({ 
                deportistas: state.deportistas.map( (c) => {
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






export const useDeportistaStore = create<DeportistasState>()(
    devtools(
        storeApi
    )
)
