import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { AbonosEntidadService } from "../../services";

import Swal from "sweetalert2";





interface AbonosEntidadState {

    activeAbonoEntidad: any;
    abonosEntidades: any[];
    deudaEntidades: any[];
    abonosTotales: any;
    isLoadingAbonosEntidad: boolean,
    totalAbonoEntidad: any;

    clearListadoAbonosEntidad: () => void,
    startCrearAbonosEntidad: (abono: any) => Promise<boolean>,
    startListadoAbonosEntidades: (id:string, categoria:string) => Promise<boolean>,
    startDeleteAbonoEntidad: (id:string) => Promise<boolean>,
    startAbonosTotales: (id:string) => Promise<boolean>,

}




const storeApi: StateCreator<AbonosEntidadState> = (set) => ({

    activeAbonoEntidad: null,
    abonosEntidades: [],
    deudaEntidades: [],
    abonosTotales: null,
    isLoadingAbonosEntidad: false,
    totalAbonoEntidad: null,




    clearListadoAbonosEntidad: async() => {
        set({ abonosEntidades: [], deudaEntidades: [], abonosTotales: null, totalAbonoEntidad: null });
    },



    startCrearAbonosEntidad: async(abono: any) => {
        try {
            const data = await AbonosEntidadService.createAbonoEntidad(abono);
            Swal.fire('Exitoso', 'Abonos Creado', 'success');
            set( state => ({ 
                abonosEntidades: [ data, ...state.abonosEntidades ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    
    startListadoAbonosEntidades: async(id:string, categoria:string) => {
        try {
            set({ isLoadingAbonosEntidad: true });
            const { data, totales } = await AbonosEntidadService.listAbonosXEntidad(id, categoria);
            set({ abonosEntidades: data, totalAbonoEntidad: totales, isLoadingAbonosEntidad: false });
            return true;
        } catch (error:any) {
            set({ isLoadingAbonosEntidad: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startAbonosTotales: async(id: string) => {
        try {
            set({ isLoadingAbonosEntidad: true });
            const data = await AbonosEntidadService.listPagoTotales(id);
            set({ deudaEntidades: data.clubes, abonosTotales: data.totales, isLoadingAbonosEntidad: false });
            return true;
        } catch (error:any) {
            set({ isLoadingAbonosEntidad: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    
    startDeleteAbonoEntidad: async(id: string) => {
        try {
            const data = await AbonosEntidadService.eliminarAbono(id);
            Swal.fire('Exitoso', 'Abono Eliminado', 'success');
            set( state => ({ 
                abonosEntidades: state.abonosEntidades.filter( (c) => c.id !== data.id)
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



});



export const useAbonosEntidadStore = create<AbonosEntidadState>()(
    devtools(
        storeApi
    )
)
