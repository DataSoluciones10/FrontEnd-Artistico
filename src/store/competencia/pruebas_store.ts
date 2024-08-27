
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { PruebasService } from "../../services";
import { useSocketStore } from "../sistema/sockets.store";
import { useClasificatoriaStore } from "./clasificatoria_store";

import Swal from "sweetalert2";






interface PruebasState {

    activePrueba: any | null;
    pruebasDeportista: any[];
    pruebasEntidad: any[];
    isLoadingPruebas: boolean,



    clearActivePrueba: () => void,
    startPruebaID: (id:string) => Promise<boolean>,
    clearActiveListPruebas: (tipo:string) => void,
    startCrearPrueba: (prueba: any) => Promise<any>,
    startListadoPruebasXFiltros: (pruebas:any) => Promise<boolean>,
    startListadoPruebasXArbitro: () => Promise<boolean>,
    startActualizarPrueba: (prueba:any) => Promise<boolean>,
    startEliminarPrueba: (prueba:string) => Promise<boolean>,

}





const storeApi: StateCreator<PruebasState> = (set) => ({


    activePrueba: null,
    pruebasDeportista: [],
    pruebasEntidad: [],
    isLoadingPruebas: false,



    clearActivePrueba: async() => {
        set({ activePrueba: null });
    },


    
    clearActiveListPruebas: async(tipo) => {
        if(tipo === 'DEPORTISTAS') { 
            set({ pruebasEntidad: [] });
        } else {
            set({ pruebasDeportista: [], pruebasEntidad: [] });
        }
    },



    startPruebaID: async(id: string) => {
        try {
            const data = await PruebasService.pruebaPorID(id);
            set({ activePrueba: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startListadoPruebasXFiltros: async(pruebas) => {
        set({ isLoadingPruebas: true });
        try {
            const data = await PruebasService.listadoPruebasXFiltro(pruebas);
            if(pruebas.tipoReporte === 'DEPORTISTAS') {
                set({ pruebasDeportista: data, pruebasEntidad: [], isLoadingPruebas: false });
                return true;
            } else {
                set({ pruebasEntidad: data, pruebasDeportista: [], isLoadingPruebas: false });
                return true;
            }
        } catch (error:any) {
            set({ isLoadingPruebas: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },
    
    

    startListadoPruebasXArbitro: async() => {
        try {
            const data = await PruebasService.pruebaPorArbitro();
            set({ pruebasDeportista: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    

    startCrearPrueba: async(prueba: any) => {
        try {
            const data = await PruebasService.createPrueba(prueba);
            if(data.clasifica) {
                useClasificatoriaStore.getState().agregarClasificatoria(data.data);
            } else {
                set( state => ({ pruebasDeportista: [ data.data, ...state.pruebasDeportista ] }));
            }
            const { socket } = useSocketStore.getState();
            socket?.emit('crear-prueba', { data });
            return data;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    


    startActualizarPrueba: async(prueba: any) => {
        try {
            const data = await PruebasService.updatePrueba(prueba);
            set( state => ({ 
                pruebasDeportista: state.pruebasDeportista.map( (c) => {
                    if(c.id === data.id){ return data }
                    return c
                })
            }));
            Swal.fire('Exitoso', 'Prueba Actualizada', 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startEliminarPrueba: async(id: string) => {
        try {
            const data = await PruebasService.eliminarPrueba(id);
            set( state => ({ 
                pruebasDeportista: state.pruebasDeportista.filter( (c) => c.id !== data.id )
            }));
            Swal.fire('Exitoso', 'Prueba Eliminada', 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    


});





export const usePruebasStore = create<PruebasState>()(
    devtools(
        storeApi
    )
)
