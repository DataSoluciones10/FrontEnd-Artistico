
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { ClasificatoriaService } from "../../services";

import Swal from "sweetalert2";






interface ClasificatoriasState {

    activeClasificatoria: any | null;
    clasificatorias: any[];
    clasificatoriasXJuez: any[];
    isLoadingClasificatoria: boolean,



    clearActiveListClasificatorias: () => void,
    limpiarListadoClasificatorias: () => void,
    startGenerarClasificatorias: (datos:any) => Promise<boolean>,
    startListadoClasificatoriaXRondas: (id:string) => Promise<boolean>,
    startListadoClasificatoriaXArbitro: () => Promise<boolean>,
    listadoClasificatoriaXFiltro: (id:any) => Promise<boolean>,
    agregarClasificatoria: (dato:any) => void,

}





const storeApi: StateCreator<ClasificatoriasState> = (set) => ({


    activeClasificatoria: null,
    clasificatorias: [],
    clasificatoriasXJuez: [],
    isLoadingClasificatoria: false,


    
    clearActiveListClasificatorias: () => {
        set({ clasificatoriasXJuez: [] });
    },



    limpiarListadoClasificatorias: () => {
        set({ clasificatorias: [] });
    },



    agregarClasificatoria: async(dato) => {
        set( state => ({ clasificatoriasXJuez: [ dato, ...state.clasificatoriasXJuez ] }));
    },


    

    startListadoClasificatoriaXRondas: async(id) => {
        set({ isLoadingClasificatoria: true });
        try {
            const data = await ClasificatoriaService.listadoClasificatoriaXRonda(id);
            set({ clasificatorias: data, isLoadingClasificatoria: false });
            return true;
        } catch (error:any) {
            set({ isLoadingClasificatoria: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },
    


    listadoClasificatoriaXFiltro: async(valor) => {
        set({ isLoadingClasificatoria: true });
        try {
            const data = await ClasificatoriaService.listadoClasificatoriaXFiltro(valor);
            set({ clasificatoriasXJuez: data, isLoadingClasificatoria: false });
            return true;
        } catch (error:any) {
            set({ isLoadingClasificatoria: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startListadoClasificatoriaXArbitro: async() => {
        try {
            const data = await ClasificatoriaService.clasificatoriaPorArbitro();
            set({ clasificatoriasXJuez: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    


    startGenerarClasificatorias: async(datos: any) => {
        try {
            const data = await ClasificatoriaService.generarClasificatoria(datos);
            set({ clasificatorias: data });
            Swal.fire('Exitoso', 'Generación de Series', 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



});




export const useClasificatoriaStore = create<ClasificatoriasState>()(
    devtools(
        storeApi
    )
)
