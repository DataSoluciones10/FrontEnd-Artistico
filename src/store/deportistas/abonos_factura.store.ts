
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";

import { AbonoFacturaService } from "../../services";
import { useFacturaDeportistaStore } from "./factura_deportista.store";
import Swal from "sweetalert2";








interface AbonosFacturaState {

    activeAbono: any;
    abonos: any;
    isLoadingAbonos: boolean;
    
    startCrearAbono: (abono: any) => Promise<boolean>,
    startListadoAbonosXFactura: (id: string) => Promise<boolean>,
    listadoAbonoFacturaClear: () => boolean,

}




const storeApi: StateCreator<AbonosFacturaState> = (set) => ({


    activeAbono: null,
    abonos: [],
    isLoadingAbonos: false,
    

    

    startCrearAbono: async(abono: any) => {
        try {
            const data = await AbonoFacturaService.createAbonoFactura(abono);
            Swal.fire('Exitoso', 'Abono Creado', 'success');
            set( state => ({ 
                abonos: state.abonos.map( (c:any) => {
                    if(c.id === data.abono.id){ return data.abono }
                    return c
                })
            }));
            useFacturaDeportistaStore.getState().startUpdateFacturasDeportista(data.factura);
            return true;
        } catch (error:any) {
            Swal.fire('Importante', error.message, 'info');
            return false;
        }
    },



    startListadoAbonosXFactura: async(id) => {
        try {
            set({ isLoadingAbonos: true });
            const data = await AbonoFacturaService.listAbonosXFactura(id);
            set({ abonos: data, isLoadingAbonos: false });
            return true;
        } catch (error:any) {
            set({ isLoadingAbonos: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    
    listadoAbonoFacturaClear: () => {
        set({ abonos: [] });
        return true;
    },



});






export const useAbonosFacturaStore = create<AbonosFacturaState>()(
    devtools(
        storeApi
    )
)
