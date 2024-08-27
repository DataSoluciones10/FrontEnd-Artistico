
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { HistorialNumeroService } from "../../services";

import Swal from "sweetalert2";






interface HistorialNumeroState {

    activeNumero: any;
    isLoadingHistorialNumero: boolean,
    // categoriasTemporada: any[];
    // total: number;

    startGenerarNumeracion: (id:any) => Promise<any>,
    startActualizarNumero: (numero: any) => Promise<any>,
    startClearActiveNumero: () => void,
    startNumeroXDeportista: (numero: string) => Promise<boolean>,

}




const storeApi: StateCreator<HistorialNumeroState> = (set) => ({

    activeNumero: null,
    isLoadingHistorialNumero: false,


    startClearActiveNumero: async() => {
        set({ activeNumero: null });
    },


    

    startNumeroXDeportista: async(id: string) => {
        try {
            const data = await HistorialNumeroService.historialNumeroPorID(id);
            set({ activeNumero: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    


    startGenerarNumeracion: async(numeracion) => {
        set({ isLoadingHistorialNumero: true });
        try {
            const data = await HistorialNumeroService.generarNumeracion(numeracion);
            set({ isLoadingHistorialNumero: false });
            Swal.fire('Exitoso', `Numeración Generada`, 'success');
            return data;
        } catch (error:any) {
            set({ isLoadingHistorialNumero: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startActualizarNumero: async(numeracion) => {
        try {
            const data = await HistorialNumeroService.actualizarNumeroDeportista(numeracion);
            Swal.fire('Exitoso', `Numero Actualizado`, 'success');
            return data;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




});





export const useHistorialNumeroStore = create<HistorialNumeroState>()(
    devtools(
        storeApi
    )
)
