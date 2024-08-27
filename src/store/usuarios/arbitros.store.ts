
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";

import { ArbitrosService } from "../../services";
import Swal from "sweetalert2";







interface ArbitrosState {

    activeArbitro: any;
    arbitros: any;
    isLoadingArbitro: boolean;
    total: number;

    
    startMisArbitros: () => Promise<boolean>,
    startCrearArbitro: (arbitro: any) => Promise<boolean>,
    startUpdateArbitro: (arbitro: any) => Promise<boolean>,
    startUpdateArrayArbitros: (arbitro: any) => Promise<boolean>,

}




const storeApi: StateCreator<ArbitrosState> = (set) => ({

    activeArbitro: null,
    arbitros: [],
    isLoadingArbitro: false,
    total: 0,


    

    startMisArbitros: async() => {
        try {
            set({ isLoadingArbitro: true });
            const data = await ArbitrosService.listadoMisArbitros();
            set({ arbitros: data.data, isLoadingArbitro: false });
            return true;
        } catch (error:any) {
            set({ isLoadingArbitro: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startCrearArbitro: async(arbitro: any) => {
        try {
            const data = await ArbitrosService.createArbitro(arbitro);
            Swal.fire('Exitoso', 'Arbitro Creado', 'success');
            set( state => ({ 
                arbitros: [ data, ...state.arbitros ]
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startUpdateArbitro: async(arbitro: any) => {
        try {
            const data = await ArbitrosService.updateArbitro(arbitro);
            Swal.fire('Exitoso', 'Arbitro Actualizado', 'success');
            set( state => ({ 
                arbitros: state.arbitros.map( (c:any) => {
                    if(c.id === data.id) return data

                    return c
                })
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startUpdateArrayArbitros: async(arbitro: any) => {
        try {
            const data = await ArbitrosService.updateArrayArbitros(arbitro);
            Swal.fire('Exitoso', 'Arbitros Actualizados', 'success');
            set({ arbitros: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




});






export const useArbitrosStore = create<ArbitrosState>()(
    devtools(
        storeApi
    )
)
